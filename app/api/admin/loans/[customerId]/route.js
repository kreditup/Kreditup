import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { COOKIE_NAME, verifySession } from "../../../../../lib/auth";
import { demoLoans, demoAudit } from "../../../../../lib/demo-data";

export async function PATCH(request, { params }) {
  const cookieStore = await cookies();
  const session = verifySession(cookieStore.get(COOKIE_NAME)?.value);
  if (!session || session.role !== "admin") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  const { customerId } = await params;
  const loan = demoLoans[customerId];
  if (!loan) return NextResponse.json({ error: "Customer loan not found" }, { status: 404 });

  const body = await request.json();
  const loanAmount = Number(body.loanAmount);
  const remainingBalance = Number(body.remainingBalance);
  const dueDate = String(body.dueDate || "");
  if (!Number.isFinite(loanAmount) || loanAmount < 0 || !Number.isFinite(remainingBalance) || remainingBalance < 0) {
    return NextResponse.json({ error: "Amounts must be valid positive numbers" }, { status: 400 });
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dueDate)) {
    return NextResponse.json({ error: "Invalid due date" }, { status: 400 });
  }

  const changes = [];
  if (loan.loanAmount !== loanAmount) changes.push({ field: "Loan amount", oldValue: loan.loanAmount, newValue: loanAmount });
  if (loan.remainingBalance !== remainingBalance) changes.push({ field: "Remaining balance", oldValue: loan.remainingBalance, newValue: remainingBalance });
  if (loan.dueDate !== dueDate) changes.push({ field: "Due date", oldValue: loan.dueDate, newValue: dueDate });

  loan.loanAmount = loanAmount;
  loan.remainingBalance = remainingBalance;
  loan.dueDate = dueDate;

  if (changes.length) {
    demoAudit.unshift({
      id: `AUD-${Date.now()}`,
      customerId,
      customerName: loan.customerName,
      date: new Date().toISOString(),
      adminId: session.id,
      adminName: session.name,
      changes,
    });
  }
  return NextResponse.json({ loan, changed: changes.length > 0 });
}
