import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { COOKIE_NAME, verifySession } from "../../../../lib/auth";
import { demoLoans, demoPayments } from "../../../../lib/demo-data";

export async function GET() {
  const cookieStore = await cookies();
  const session = verifySession(cookieStore.get(COOKIE_NAME)?.value);
  if (!session || session.role !== "customer") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  const loan = demoLoans[session.id];
  if (!loan) return NextResponse.json({ error: "Loan not found" }, { status: 404 });
  return NextResponse.json({ loan, payments: demoPayments[session.id] || [] });
}
