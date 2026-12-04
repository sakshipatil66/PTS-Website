import crypto from "node:crypto";
import type { NextFunction, Request, Response } from "express";
import {
  readJsonArray,
  sanitizePublicUser,
  USERS_FILE,
  type PublicUser,
  type StoredUser,
  type UserRole,
} from "./store";

const EPHEMERAL_SECRET = crypto.randomBytes(32).toString("hex");
const TOKEN_TTL_MS = 1000 * 60 * 60 * 24; // 24 hours
const revokedTokenIds = new Set<string>();

function getSigningSecret(): string {
  const primary = process.env.SESSION_SECRET?.trim();
  if (primary && primary.length >= 16) {
    return primary;
  }
  const legacy = process.env.PTS_SESSION_SECRET?.trim();
  if (legacy && legacy.length >= 16) {
    return legacy;
  }
  if (process.env.NODE_ENV === "production") {
    throw new Error(
      "SESSION_SECRET (minimum 16 characters) is required in production; ephemeral fallback is disabled."
    );
  }
  return EPHEMERAL_SECRET;
}

export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const hash = crypto.scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${hash}`;
}

export function verifyPassword(password: string, storedHash: string): boolean {
  const [salt, keyHex] = storedHash.split(":");
  if (!salt || !keyHex) return false;
  try {
    const derived = crypto.scryptSync(password, salt, 64);
    const keyBuf = Buffer.from(keyHex, "hex");
    if (derived.length !== keyBuf.length) return false;
    return crypto.timingSafeEqual(derived, keyBuf);
  } catch {
    return false;
  }
}

interface TokenPayload {
  jti: string;
  sub: string;
  role: UserRole;
  exp: number;
}

export function issueSessionToken(user: StoredUser): string {
  const payload: TokenPayload = {
    jti: crypto.randomUUID(),
    sub: user.id,
    role: user.role,
    exp: Date.now() + TOKEN_TTL_MS,
  };
  const encoded = Buffer.from(JSON.stringify(payload), "utf8").toString(
    "base64url"
  );
  const sig = crypto
    .createHmac("sha256", getSigningSecret())
    .update(encoded)
    .digest("base64url");
  return `${encoded}.${sig}`;
}

export function verifySessionToken(token: string): TokenPayload | null {
  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const [encoded, sig] = parts;
  if (!encoded || !sig) return null;

  const expectedSig = crypto
    .createHmac("sha256", getSigningSecret())
    .update(encoded)
    .digest("base64url");

  try {
    const sigBuf = Buffer.from(sig, "utf8");
    const expectedBuf = Buffer.from(expectedSig, "utf8");
    if (
      sigBuf.length !== expectedBuf.length ||
      !crypto.timingSafeEqual(sigBuf, expectedBuf)
    ) {
      return null;
    }

    const parsed = JSON.parse(
      Buffer.from(encoded, "base64url").toString("utf8")
    ) as Partial<TokenPayload>;

    if (
      !parsed.jti ||
      !parsed.sub ||
      !parsed.role ||
      typeof parsed.exp !== "number"
    ) {
      return null;
    }
    if (parsed.exp < Date.now()) return null;
    if (revokedTokenIds.has(parsed.jti)) return null;

    return parsed as TokenPayload;
  } catch {
    return null;
  }
}

export function revokeSessionToken(token: string): void {
  const payload = verifySessionToken(token);
  if (payload?.jti) {
    revokedTokenIds.add(payload.jti);
  }
}

export interface AuthenticatedRequest extends Request {
  authUser?: PublicUser;
  authToken?: string;
}

function extractBearerToken(req: Request): string | null {
  const header = req.headers.authorization;
  if (!header || !header.startsWith("Bearer ")) return null;
  return header.slice(7).trim() || null;
}

export async function resolveUserFromRequest(
  req: Request
): Promise<{ user: PublicUser; token: string } | null> {
  const token = extractBearerToken(req);
  if (!token) return null;
  const payload = verifySessionToken(token);
  if (!payload) return null;

  const users = await readJsonArray<StoredUser>(USERS_FILE);
  const found = users.find((u) => u.id === payload.sub && u.active);
  if (!found) return null;
  return { user: sanitizePublicUser(found), token };
}

export async function requireAuth(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): Promise<void> {
  const resolved = await resolveUserFromRequest(req);
  if (!resolved) {
    res.status(401).json({
      ok: false,
      error: "Authentication required. Please sign in to continue.",
    });
    return;
  }
  req.authUser = resolved.user;
  req.authToken = resolved.token;
  next();
}

export function requireRole(allowedRoles: UserRole[]) {
  return async (
    req: AuthenticatedRequest,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    const resolved = await resolveUserFromRequest(req);
    if (!resolved) {
      res.status(401).json({
        ok: false,
        error: "Authentication required. Please sign in to continue.",
      });
      return;
    }
    if (!allowedRoles.includes(resolved.user.role)) {
      res.status(403).json({
        ok: false,
        error: "You do not have permission to perform this action.",
      });
      return;
    }
    req.authUser = resolved.user;
    req.authToken = resolved.token;
    next();
  };
}

export const ADMIN_ROLES: UserRole[] = ["super_admin", "manager", "sales"];

interface RateBucket {
  count: number;
  resetAt: number;
}

export function createRateLimiter(options: {
  windowMs: number;
  max: number;
  message?: string;
}) {
  const buckets = new Map<string, RateBucket>();

  return (req: Request, res: Response, next: NextFunction): void => {
    const ip =
      (req.headers["x-forwarded-for"] as string | undefined)
        ?.split(",")[0]
        ?.trim() ||
      req.ip ||
      "unknown";
    const now = Date.now();
    const existing = buckets.get(ip);

    if (!existing || existing.resetAt <= now) {
      buckets.set(ip, { count: 1, resetAt: now + options.windowMs });
      // Prune stale buckets periodically
      if (buckets.size > 1000) {
        for (const [key, val] of buckets.entries()) {
          if (val.resetAt <= now) buckets.delete(key);
        }
      }
      next();
      return;
    }

    existing.count += 1;
    if (existing.count > options.max) {
      res.status(429).json({
        ok: false,
        error:
          options.message ||
          "Too many requests in a short period. Please wait a moment and try again.",
      });
      return;
    }

    next();
  };
}
