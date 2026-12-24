import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { COOKIE_NAME, verifySession } from "../../../../lib/auth";
import { demoLoans, demoPayments, demoAudit } from "../../../../lib/demo-data";

export async function GET(request) {
  const cookieStore = await cookies();
  const session = verifySession(cookieStore.get(COOKIE_NAME)?.value);
  if (!session || session.role !== "admin") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  const mobile = new URL(request.url).searchParams.get("mobile")?.replace(/\D/g, "");
  const loans = Object.values(demoLoans).filter((loan) => !mobile || loan.mobile.replace(/\D/g, "").includes(mobile));
  return NextResponse.json({
    loans: loans.map((loan) => ({
      ...loan,
      payments: demoPayments[loan.customerId] || [],
    })),
    audit: demoAudit,
  });
}
