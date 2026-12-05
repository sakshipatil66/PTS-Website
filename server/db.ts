import { Pool, type PoolClient, type QueryResult, type QueryResultRow } from "pg";

const IS_SERVERLESS = Boolean(process.env.VERCEL || process.env.PTS_SERVERLESS);

let cachedPool: Pool | null = null;

export function isDatabaseConfigured(): boolean {
  return Boolean(process.env.DATABASE_URL?.trim());
}

function resolveSslOption(
  connectionString: string
): false | { rejectUnauthorized: boolean } {
  const lower = connectionString.toLowerCase();
  if (
    lower.includes("sslmode=disable") ||
    lower.includes("localhost") ||
    lower.includes("127.0.0.1")
  ) {
    return false;
  }
  const rejectUnauthorized =
    process.env.DATABASE_SSL_REJECT_UNAUTHORIZED?.trim().toLowerCase() !== "false";
  return { rejectUnauthorized };
}

export function getPgPool(): Pool {
  if (!cachedPool) {
    const connectionString = process.env.DATABASE_URL?.trim();
    if (!connectionString) {
      throw new Error(
        "DATABASE_URL is not configured. Refusing to initialize PostgreSQL pool."
      );
    }

    try {
      cachedPool = new Pool({
        connectionString,
        max: IS_SERVERLESS ? 3 : 10,
        idleTimeoutMillis: 15_000,
        connectionTimeoutMillis: 8_000,
        allowExitOnIdle: IS_SERVERLESS,
        ssl: resolveSslOption(connectionString),
      });

      cachedPool.on("error", (err) => {
        console.error("[PTS Postgres Pool] Unexpected idle client error:", err.message);
      });
    } catch (err) {
      console.warn(
        "[PTS Postgres Pool] Failed to initialize pool — using offline stub:",
        err instanceof Error ? err.message : String(err)
      );
      cachedPool = {
        query: async () => ({ rows: [], rowCount: 0, command: "", oid: 0, fields: [] }),
        connect: async () => ({
          query: async () => ({ rows: [], rowCount: 0, command: "", oid: 0, fields: [] }),
          release: () => {},
        }),
        on: () => cachedPool as Pool,
      } as unknown as Pool;
    }
  }
  return cachedPool;
}

export async function pgQuery<T extends QueryResultRow = QueryResultRow>(
  sql: string,
  params: unknown[] = []
): Promise<QueryResult<T>> {
  return getPgPool().query<T>(sql, params);
}

export async function withPgTransaction<T>(
  fn: (client: PoolClient) => Promise<T>
): Promise<T> {
  const client = await getPgPool().connect();
  try {
    await client.query("BEGIN");
    const result = await fn(client);
    await client.query("COMMIT");
    return result;
  } catch (err) {
    await client.query("ROLLBACK").catch(() => {});
    throw err;
  } finally {
    client.release();
  }
}

export async function checkDatabaseReachable(): Promise<boolean> {
  if (!isDatabaseConfigured()) return false;
  try {
    await pgQuery("SELECT 1");
    return true;
  } catch {
    return false;
  }
}

export async function consumeDatabaseRateLimit(
  bucketKey: string,
  windowMs: number,
  max: number
): Promise<{ allowed: boolean; count: number; resetAt: number }> {
  const now = Date.now();
  const nextResetAt = now + windowMs;

  const result = await pgQuery<{ count: number; reset_at: string | number }>(
    `INSERT INTO public.rate_limit_buckets (bucket_key, count, reset_at)
     VALUES ($1, 1, $2)
     ON CONFLICT (bucket_key) DO UPDATE
       SET count = CASE
             WHEN public.rate_limit_buckets.reset_at <= $3 THEN 1
             ELSE public.rate_limit_buckets.count + 1
           END,
           reset_at = CASE
             WHEN public.rate_limit_buckets.reset_at <= $3 THEN $2
             ELSE public.rate_limit_buckets.reset_at
           END
     RETURNING count, reset_at`,
    [bucketKey, nextResetAt, now]
  );

  if (Math.random() < 0.02) {
    void pgQuery(
      `DELETE FROM public.rate_limit_buckets
       WHERE ctid IN (
         SELECT ctid FROM public.rate_limit_buckets WHERE reset_at < $1 LIMIT 200
       )`,
      [now]
    ).catch(() => {});
  }

  const row = result.rows[0];
  const count = Number(row?.count ?? 1);
  const resetAt = Number(row?.reset_at ?? nextResetAt);
  return {
    allowed: count <= max,
    count,
    resetAt,
  };
}
