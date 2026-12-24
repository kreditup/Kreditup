"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function LoginPage() {
  const router = useRouter();
  const [role, setRole] = useState("customer");
  const [mobile, setMobile] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(event) {
    event.preventDefault();
    setLoading(true);
    setError("");
    const response = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ role, mobile, password }),
    });
    const data = await response.json();
    setLoading(false);
    if (!response.ok) {
      setError(data.error);
      return;
    }
    router.push(role === "admin" ? "/admin" : "/customer");
  }

  return (
    <main className="login-shell">
      <section className="login-card" aria-labelledby="login-title">
        <div className="brand">
          <div className="brand-mark">K</div>
          <div>
            <strong>KREDITUP</strong>
            <span>LOAN ACCOUNT</span>
          </div>
        </div>
        <div className="login-heading">
          <p className="eyebrow">Secure demo access</p>
          <h1 id="login-title">Welcome back</h1>
          <p>Sign in to view your KREDITUP account.</p>
        </div>
        <div className="role-tabs" role="tablist" aria-label="Account type">
          <button type="button" className={role === "customer" ? "active" : ""} onClick={() => setRole("customer")}>Customer</button>
          <button type="button" className={role === "admin" ? "active" : ""} onClick={() => setRole("admin")}>Admin</button>
        </div>
        <form onSubmit={submit}>
          <label>
            Registered mobile number
            <input inputMode="tel" autoComplete="tel" value={mobile} onChange={(event) => setMobile(event.target.value)} placeholder="08012345678" required />
          </label>
          <label>
            Password
            <input type="password" autoComplete="current-password" value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Enter password" required />
          </label>
          {error && <p className="form-error" role="alert">{error}</p>}
          <button className="primary-button" type="submit" disabled={loading}>{loading ? "Signing in..." : "Sign in"}</button>
        </form>
        <details className="demo-accounts">
          <summary>Demo credentials</summary>
          <p><b>Customer:</b> 08012345678 / Customer123!</p>
          <p><b>Admin:</b> 08000000001 / Admin123!</p>
        </details>
      </section>
    </main>
  );
}
