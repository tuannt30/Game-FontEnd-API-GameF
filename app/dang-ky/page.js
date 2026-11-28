"use client";

import { useState } from "react";
import Link from "next/link";
import { callApi } from "../../lib/api";

export default function DangKyPage() {
  const [regUsername, setRegUsername] = useState("");
  const [regPassword, setRegPassword] = useState("");
  const [regLoading, setRegLoading] = useState(false);
  const [regError, setRegError] = useState("");
  const [regSuccess, setRegSuccess] = useState("");

  async function handleRegister(e) {
    e.preventDefault();
    setRegLoading(true);
    setRegError("");
    setRegSuccess("");

    try {
      await callApi("/api/auth/register", "POST", {
        username: regUsername,
        password: regPassword,
      });

      setRegSuccess(`Đã tạo tài khoản "${regUsername}". Hãy đăng nhập để tiếp tục.`);
      setRegUsername("");
      setRegPassword("");
    } catch (err) {
      if (err.status === 409 || (err.message && err.message.toLowerCase().includes("exist"))) {
        setRegError("Tên đăng nhập đã tồn tại");
      } else {
        setRegError(err.message || "Tạo tài khoản thất bại.");
      }
    } finally {
      setRegLoading(false);
    }
  }

  return (
    <main style={{ padding: "var(--space-xl) 0", minHeight: "80vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div className="container" style={{ maxWidth: "480px" }}>
        <div style={{ backgroundColor: "var(--color-bg-secondary)", padding: "var(--space-lg)", borderRadius: "var(--border-radius)", border: "1px solid var(--color-border)" }}>
          <h1 style={{ fontSize: "2rem", fontFamily: "var(--font-family-condensed)", marginBottom: "1.5rem", color: "var(--color-accent)", textAlign: "center" }}>
            Tạo Tài Khoản Mới
          </h1>
          <form onSubmit={handleRegister} style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
            <div>
              <label style={{ display: "block", marginBottom: "0.5rem", fontWeight: "500" }}>Tên đăng nhập (3-50 ký tự)</label>
              <input
                type="text"
                required
                minLength={3}
                maxLength={50}
                value={regUsername}
                onChange={(e) => setRegUsername(e.target.value)}
                style={{ width: "100%", padding: "0.75rem", borderRadius: "var(--border-radius)", border: "1px solid var(--color-border)", backgroundColor: "var(--color-bg-primary)", color: "var(--color-text-main)" }}
                placeholder="Chọn tên đăng nhập"
              />
            </div>
            <div>
              <label style={{ display: "block", marginBottom: "0.5rem", fontWeight: "500" }}>Mật khẩu (từ 6 ký tự)</label>
              <input
                type="password"
                required
                minLength={6}
                maxLength={100}
                value={regPassword}
                onChange={(e) => setRegPassword(e.target.value)}
                style={{ width: "100%", padding: "0.75rem", borderRadius: "var(--border-radius)", border: "1px solid var(--color-border)", backgroundColor: "var(--color-bg-primary)", color: "var(--color-text-main)" }}
                placeholder="Mật khẩu bảo mật"
              />
            </div>

            {regError && (
              <div style={{ color: "var(--color-danger)", fontSize: "0.95rem", fontWeight: "500" }}>
                {regError}
              </div>
            )}

            {regSuccess && (
              <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                <div style={{ color: "var(--color-success)", fontSize: "0.95rem", fontWeight: "500" }}>
                  {regSuccess}
                </div>
                <Link
                  href="/dang-nhap"
                  style={{ backgroundColor: "var(--color-primary)", color: "#fff", padding: "0.75rem", borderRadius: "var(--border-radius)", fontWeight: "600", textAlign: "center", display: "block" }}
                >
                  Đăng nhập ngay
                </Link>
              </div>
            )}

            {!regSuccess && (
              <button
                type="submit"
                disabled={regLoading}
                style={{ backgroundColor: "var(--color-accent)", color: "#0f172a", padding: "0.875rem", borderRadius: "var(--border-radius)", fontWeight: "700", border: "none", cursor: regLoading ? "not-allowed" : "pointer", opacity: regLoading ? 0.7 : 1 }}
              >
                {regLoading ? "Đang xử lý..." : "Đăng Ký Tài Khoản"}
              </button>
            )}
          </form>

          <div style={{ marginTop: "1.5rem", textAlign: "center", fontSize: "0.95rem", color: "var(--color-text-muted)" }}>
            Đã có tài khoản?{" "}
            <Link href="/dang-nhap" style={{ color: "var(--color-primary)", textDecoration: "underline", fontWeight: "500" }}>
              Đăng nhập ngay
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
