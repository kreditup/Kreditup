import { NextResponse } from "next/server";
import { COOKIE_NAME, createSession } from "../../../../lib/auth";
import { demoUsers } from "../../../../lib/demo-data";

export async function POST(request) {
  const body = await request.json();
  const mobile = String(body.mobile || "").replace(/\D/g, "");
  const password = String(body.password || "");
  const role = body.role === "admin" ? "admin" : "customer";
  const user = demoUsers.find((item) => item.role === role && item.mobile === mobile && item.password === password);
  if (!user) {
    return NextResponse.json({ error: "Invalid demo account credentials" }, { status: 401 });
  }
  const response = NextResponse.json({ ok: true, role: user.role });
  response.cookies.set(COOKIE_NAME, createSession(user), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 8 * 60 * 60,
  });
  return response;
}
