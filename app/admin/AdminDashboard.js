"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

const currency = new Intl.NumberFormat("en-NG", { style: "currency", currency: "NGN", maximumFractionDigits: 0 });

export default function AdminDashboard({ adminName }) {
  const router = useRouter();
  const [mobile, setMobile] = useState("");
  const [loans, setLoans] = useState([]);
  const [audit, setAudit] = useState([]);
  const [selected, setSelected] = useState(null);
  const [draft, setDraft] = useState(null);
  const [message, setMessage] = useState("");

  async function load(search = "") {
    const response = await fetch(`/api/admin/customers${search ? `?mobile=${encodeURIComponent(search)}` : ""}`);
    if (response.status === 403) {
      router.push("/login");
      return;
    }
    const data = await response.json();
    setLoans(data.loans || []);
    setAudit(data.audit || []);
  }

  useEffect(() => { load(); }, []);

  function chooseLoan(loan) {
    setSelected(loan);
    setDraft({ loanAmount: loan.loanAmount, remainingBalance: loan.remainingBalance, dueDate: loan.dueDate });
    setMessage("");
  }

  async function saveChanges() {
    const response = await fetch(`/api/admin/loans/${selected.customerId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(draft),
    });
    const data = await response.json();
    if (!response.ok) {
      setMessage(data.error);
      return;
    }
    setMessage("Changes saved.");
    setSelected(data.loan);
    await load(mobile);
  }

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/login");
  }

  return (
    <main className="app-shell">
      <header className="topbar">
        <div className="brand light">
          <div className="brand-mark">K</div>
          <div><strong>KREDITUP</strong><span>ADMIN PORTAL</span></div>
        </div>
        <button className="logout-button" onClick={logout}>Sign out</button>
      </header>
      <div className="dashboard">
        <aside className="sidebar">
          <p className="eyebrow">Administration</p>
          <nav><button className="nav-active">Loan accounts</button></nav>
          <div className="admin-profile"><div className="avatar">AY</div><div><b>{adminName}</b><span>Administrator</span></div></div>
        </aside>
        <section className="content">
          <div className="page-heading"><div><p className="eyebrow">Loan management</p><h1>Customer accounts</h1></div></div>
          <form className="search-form" onSubmit={(event) => { event.preventDefault(); load(mobile); }}>
            <label>Search by registered mobile number</label>
            <div className="search-row">
              <input inputMode="tel" value={mobile} onChange={(event) => setMobile(event.target.value)} placeholder="e.g. 08012345678" />
              <button className="primary-button" type="submit">Search</button>
            </div>
          </form>

          <div className="admin-grid">
            <section className="panel">
              <h2>Customers</h2>
              {loans.length === 0 ? <p className="empty-state">No matching customer found.</p> : loans.map((loan) => (
                <button className={`customer-row ${selected?.customerId === loan.customerId ? "selected" : ""}`} key={loan.customerId} onClick={() => chooseLoan(loan)}>
                  <div className="avatar small">{loan.customerName.split(" ").map((word) => word[0]).join("")}</div>
                  <div><b>{loan.customerName}</b><span>{loan.mobile}</span></div>
                  <span className="status">{loan.status}</span>
                </button>
              ))}
            </section>

            {selected && draft ? (
              <section className="panel detail-panel">
                <div className="panel-heading"><div><p className="eyebrow">{selected.id}</p><h2>{selected.customerName}</h2></div><span className="status">{selected.status}</span></div>
                <div className="edit-grid">
                  <label>Loan amount<input type="number" min="0" value={draft.loanAmount} onChange={(event) => setDraft({ ...draft, loanAmount: Number(event.target.value) })} /></label>
                  <label>Remaining balance<input type="number" min="0" value={draft.remainingBalance} onChange={(event) => setDraft({ ...draft, remainingBalance: Number(event.target.value) })} /></label>
                  <label>Due date<input type="date" value={draft.dueDate} onChange={(event) => setDraft({ ...draft, dueDate: event.target.value })} /></label>
                </div>
                {message && <p className={message === "Changes saved." ? "success-message" : "form-error"}>{message}</p>}
                <div className="button-row">
                  <button className="primary-button" onClick={saveChanges}>Save changes</button>
                  <button className="secondary-button" onClick={() => { setDraft({ loanAmount: selected.loanAmount, remainingBalance: selected.remainingBalance, dueDate: selected.dueDate }); setMessage(""); }}>Cancel</button>
                </div>

                <h3>Payment history</h3>
                <div className="table-wrap">
                  <table><thead><tr><th>Date</th><th>Amount</th><th>Method</th><th>Reference</th></tr></thead><tbody>
                    {(selected.payments || []).map((payment) => <tr key={payment.id}><td>{payment.date}</td><td>{currency.format(payment.amount)}</td><td>{payment.method}</td><td>{payment.reference}</td></tr>)}
                  </tbody></table>
                </div>
              </section>
            ) : <section className="panel detail-placeholder"><b>Select a customer</b><p>Customer loan details and payment history will appear here.</p></section>}
          </div>

          <section className="panel audit-panel">
            <h2>Audit history</h2>
            {audit.length === 0 ? <p className="empty-state">No loan changes have been recorded.</p> : <div className="table-wrap"><table><thead><tr><th>Date</th><th>Customer</th><th>Changes</th><th>Admin</th></tr></thead><tbody>
              {audit.map((entry) => <tr key={entry.id}><td>{new Date(entry.date).toLocaleString()}</td><td>{entry.customerName}</td><td>{entry.changes.map((change) => `${change.field}: ${change.oldValue} → ${change.newValue}`).join("; ")}</td><td>{entry.adminName}</td></tr>)}
            </tbody></table></div>}
          </section>
        </section>
      </div>
    </main>
  );
}
