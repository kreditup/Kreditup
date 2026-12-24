import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { COOKIE_NAME, verifySession } from "../../lib/auth";
import { demoLoans, demoPayments } from "../../lib/demo-data";
import CustomerDashboard from "./CustomerDashboard";

export default async function CustomerPage() {
  const cookieStore = await cookies();
  const session = verifySession(cookieStore.get(COOKIE_NAME)?.value);
  if (!session || session.role !== "customer") redirect("/login");
  const loan = demoLoans[session.id];
  if (!loan) redirect("/login");
  return <CustomerDashboard loan={loan} payments={demoPayments[session.id] || []} customerName={session.name} />;
}
