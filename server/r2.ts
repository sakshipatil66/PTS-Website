import {
  DeleteObjectCommand,
  GetObjectCommand,
  HeadObjectCommand,
  PutObjectCommand,
  S3Client,
} from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";

let cachedR2Client: S3Client | null = null;

function resolveR2Endpoint(): string {
  const explicit = process.env.R2_ENDPOINT?.trim();
  if (explicit) return explicit;
  const accountId = process.env.R2_ACCOUNT_ID?.trim();
  return accountId ? `https://${accountId}.r2.cloudflarestorage.com` : "";
}

export function isR2Configured(): boolean {
  return Boolean(
    process.env.R2_ACCESS_KEY_ID?.trim() &&
      process.env.R2_SECRET_ACCESS_KEY?.trim() &&
      process.env.R2_BUCKET_NAME?.trim() &&
      resolveR2Endpoint()
  );
}

export function getR2BucketName(): string {
  const bucket = process.env.R2_BUCKET_NAME?.trim();
  if (!bucket) {
    throw new Error("R2_BUCKET_NAME is not configured.");
  }
  return bucket;
}

export function getR2Client(): S3Client {
  if (!cachedR2Client) {
    const endpoint = resolveR2Endpoint();
    const accessKeyId = process.env.R2_ACCESS_KEY_ID?.trim();
    const secretAccessKey = process.env.R2_SECRET_ACCESS_KEY?.trim();
    if (!endpoint || !accessKeyId || !secretAccessKey) {
      throw new Error("Cloudflare R2 credentials are incomplete.");
    }
    cachedR2Client = new S3Client({
      region: "auto",
      endpoint,
      credentials: {
        accessKeyId,
        secretAccessKey,
      },
    });
  }
  return cachedR2Client;
}

export async function createResumePresignedUpload(options: {
  objectKey: string;
  contentType: string;
  expiresInSeconds?: number;
}): Promise<{ uploadUrl: string; expiresInSeconds: number }> {
  const expiresInSeconds = options.expiresInSeconds ?? 300;
  const command = new PutObjectCommand({
    Bucket: getR2BucketName(),
    Key: options.objectKey,
    ContentType: options.contentType || "application/octet-stream",
  });
  const uploadUrl = await getSignedUrl(getR2Client(), command, {
    expiresIn: expiresInSeconds,
  });
  return { uploadUrl, expiresInSeconds };
}

export async function inspectR2ObjectHeadAndMagicBytes(objectKey: string): Promise<{
  sizeBytes: number;
  contentType: string;
  headerBytes: Buffer;
}> {
  const client = getR2Client();
  const bucket = getR2BucketName();

  const head = await client.send(
    new HeadObjectCommand({
      Bucket: bucket,
      Key: objectKey,
    })
  );

  const sizeBytes = Number(head.ContentLength ?? 0);
  const contentType = head.ContentType || "application/octet-stream";

  const rangeRes = await client.send(
    new GetObjectCommand({
      Bucket: bucket,
      Key: objectKey,
      Range: "bytes=0-15",
    })
  );

  const chunks: Buffer[] = [];
  if (rangeRes.Body) {
    const bodyStream = rangeRes.Body as AsyncIterable<Uint8Array | Buffer | string>;
    for await (const chunk of bodyStream) {
      if (typeof chunk === "string") {
        chunks.push(Buffer.from(chunk));
      } else {
        chunks.push(Buffer.from(chunk));
      }
    }
  }

  return {
    sizeBytes,
    contentType,
    headerBytes: Buffer.concat(chunks),
  };
}

export async function deleteR2Object(objectKey: string): Promise<void> {
  await getR2Client().send(
    new DeleteObjectCommand({
      Bucket: getR2BucketName(),
      Key: objectKey,
    })
  );
}

export async function createProtectedR2DownloadUrl(options: {
  objectKey: string;
  fileName: string;
  contentType?: string;
  expiresInSeconds?: number;
}): Promise<string> {
  const safeFileName = options.fileName
    .replace(/[\r\n"\\]/g, "_")
    .slice(0, 140) || "document";
  const command = new GetObjectCommand({
    Bucket: getR2BucketName(),
    Key: options.objectKey,
    ResponseContentDisposition: `attachment; filename="${safeFileName}"`,
    ...(options.contentType ? { ResponseContentType: options.contentType } : {}),
  });
  return getSignedUrl(getR2Client(), command, {
    expiresIn: options.expiresInSeconds ?? 60,
  });
}
