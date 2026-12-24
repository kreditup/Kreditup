"use client";

import { useRouter } from "next/navigation";

const currency = new Intl.NumberFormat("en-NG", { style: "currency", currency: "NGN", maximumFractionDigits: 0 });

export default function CustomerDashboard({ loan, payments, customerName }) {
  const router = useRouter();

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/login");
  }

  return (
    <main className="app-shell">
      <header className="topbar">
        <div className="brand light"><div className="brand-mark">K</div><div><strong>KREDITUP</strong><span>CUSTOMER ACCOUNT</span></div></div>
        <button className="logout-button" onClick={logout}>Sign out</button>
      </header>
      <div className="customer-shell">
        <section>
          <div className="page-heading"><div><p className="eyebrow">Your loan</p><h1>Hello, {customerName.split(" ")[0]}</h1></div><span className="status">{loan.status}</span></div>
          <div className="loan-card">
            <div><p>Remaining balance</p><h2>{currency.format(loan.remainingBalance)}</h2></div>
            <div className="loan-stats">
              <div><span>Loan amount</span><b>{currency.format(loan.loanAmount)}</b></div>
              <div><span>Due date</span><b>{new Date(`${loan.dueDate}T00:00:00`).toLocaleDateString()}</b></div>
              <div><span>Loan ID</span><b>{loan.id}</b></div>
            </div>
          </div>

          <section className="panel payment-panel">
            <h2>Payment history</h2>
            {payments.length === 0 ? <p className="empty-state">No demo payment records.</p> : <div className="table-wrap"><table><thead><tr><th>Date</th><th>Amount</th><th>Method</th><th>Reference</th></tr></thead><tbody>
              {payments.map((payment) => <tr key={payment.id}><td>{payment.date}</td><td>{currency.format(payment.amount)}</td><td>{payment.method}</td><td>{payment.reference}</td></tr>)}
            </tbody></table></div>}
          </section>
        </section>
      </div>
    </main>
  );
}
