"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { callApi, saveLogin } from "../../lib/api";

export default function DangNhapPage() {
  const router = useRouter();

  const [loginUsername, setLoginUsername] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [loginLoading, setLoginLoading] = useState(false);
  const [loginError, setLoginError] = useState("");

  async function handleLogin(e) {
    e.preventDefault();
    setLoginLoading(true);
    setLoginError("");

    try {
      const data = await callApi("/api/auth/login", "POST", {
        username: loginUsername,
        password: loginPassword,
      });

      const token = data?.token || data?.accessToken;
      const uname = data?.username || loginUsername;

      if (token) {
        saveLogin(token, uname);
        router.push("/tai-khoan");
      } else {
        throw new Error("Không nhận được token từ máy chủ.");
      }
    } catch (err) {
      if (err.status === 401) {
        setLoginError("Sai tên đăng nhập hoặc mật khẩu");
      } else {
        setLoginError(err.message || "Đăng nhập thất bại.");
      }
    } finally {
      setLoginLoading(false);
    }
  }

  return (
    <main style={{ padding: "var(--space-xl) 0", minHeight: "80vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div className="container" style={{ maxWidth: "480px" }}>
        <div style={{ backgroundColor: "var(--color-bg-secondary)", padding: "var(--space-lg)", borderRadius: "var(--border-radius)", border: "1px solid var(--color-border)" }}>
          <h1 style={{ fontSize: "2rem", fontFamily: "var(--font-family-condensed)", marginBottom: "1.5rem", color: "var(--color-primary)", textAlign: "center" }}>
            Đăng Nhập Hệ Thống
          </h1>
          <form onSubmit={handleLogin} style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
            <div>
              <label style={{ display: "block", marginBottom: "0.5rem", fontWeight: "500" }}>Tên đăng nhập</label>
              <input
                type="text"
                required
                value={loginUsername}
                onChange={(e) => setLoginUsername(e.target.value)}
                style={{ width: "100%", padding: "0.75rem", borderRadius: "var(--border-radius)", border: "1px solid var(--color-border)", backgroundColor: "var(--color-bg-primary)", color: "var(--color-text-main)" }}
                placeholder="Nhập tên đăng nhập"
              />
            </div>
            <div>
              <label style={{ display: "block", marginBottom: "0.5rem", fontWeight: "500" }}>Mật khẩu</label>
              <input
                type="password"
                required
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                style={{ width: "100%", padding: "0.75rem", borderRadius: "var(--border-radius)", border: "1px solid var(--color-border)", backgroundColor: "var(--color-bg-primary)", color: "var(--color-text-main)" }}
                placeholder="Nhập mật khẩu"
              />
            </div>

            {loginError && (
              <div style={{ color: "var(--color-danger)", fontSize: "0.95rem", fontWeight: "500" }}>
                {loginError}
              </div>
            )}

            <button
              type="submit"
              disabled={loginLoading}
              style={{ backgroundColor: "var(--color-primary)", color: "#fff", padding: "0.875rem", borderRadius: "var(--border-radius)", fontWeight: "600", border: "none", cursor: loginLoading ? "not-allowed" : "pointer", opacity: loginLoading ? 0.7 : 1 }}
            >
              {loginLoading ? "Đang xử lý..." : "Đăng Nhập"}
            </button>
          </form>

          <div style={{ marginTop: "1.5rem", textAlign: "center", fontSize: "0.95rem", color: "var(--color-text-muted)" }}>
            Chưa có tài khoản?{" "}
            <Link href="/dang-ky" style={{ color: "var(--color-accent)", textDecoration: "underline", fontWeight: "500" }}>
              Tạo tài khoản mới
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
