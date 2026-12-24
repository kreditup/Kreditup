import crypto from "node:crypto";

export const COOKIE_NAME = "kreditup_session";

export function createSession(user) {
  const payload = Buffer.from(JSON.stringify({
    id: user.id,
    role: user.role,
    name: user.name,
    exp: Date.now() + 8 * 60 * 60 * 1000,
  })).toString("base64url");
  const signature = sign(payload);
  return `${payload}.${signature}`;
}

export function verifySession(token) {
  if (!token) return null;
  const [payload, signature, ...extra] = token.split(".");
  if (!payload || !signature || extra.length) return null;
  const expected = sign(payload);
  if (!crypto.timingSafeEqual(Buffer.from(signature), Buffer.from(expected))) return null;
  try {
    const session = JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));
    if (session.exp <= Date.now()) return null;
    return session;
  } catch {
    return null;
  }
}

function sign(value) {
  const secret = process.env.SESSION_SECRET || "demo-only-session-secret-change-in-production";
  return crypto.createHmac("sha256", secret).update(value).digest("base64url");
}
