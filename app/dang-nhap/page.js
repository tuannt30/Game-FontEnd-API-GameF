"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { callApi, saveLogin } from "../../lib/api";

export default function DangNhapPage() {
  const router = useRouter();

  const [loginUsername, setLoginUsername] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [loginLoading, setLoginLoading] = useState(false);
  const [loginError, setLoginError] = useState("");

  const [regUsername, setRegUsername] = useState("");
  const [regPassword, setRegPassword] = useState("");
  const [regLoading, setRegLoading] = useState(false);
  const [regError, setRegError] = useState("");
  const [regSuccess, setRegSuccess] = useState("");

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
      const role = data?.role || "Player";

      if (token) {
        saveLogin(token, uname, role);
        router.push(role === "Admin" ? "/quan-tri" : "/tai-khoan");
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

  async function handleRegister(e) {
    e.preventDefault();
    setRegLoading(true);
    setRegError("");
    setRegSuccess("");

    try {
      const data = await callApi("/api/auth/register", "POST", {
        username: regUsername,
        password: regPassword,
      });

      const accountCode = data?.accountCode || data?.account?.accountCode || "---";
      setRegSuccess(`Đã tạo tài khoản ${regUsername} - mã tài khoản ${accountCode}. Hãy đăng nhập ở form bên cạnh.`);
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
    <main style={{ padding: "var(--space-xl) 0", minHeight: "80vh", display: "flex", alignItems: "flex-start", justifyContent: "center" }}>
      <div className="container" style={{ maxWidth: "960px", width: "100%" }}>
        <h1 style={{ fontSize: "2rem", fontFamily: "var(--font-family-condensed)", marginBottom: "0.5rem", color: "var(--color-primary)", textAlign: "center" }}>
          Đăng Nhập / Đăng Ký
        </h1>
        <p style={{ textAlign: "center", color: "var(--color-text-muted)", fontSize: "0.9rem", marginBottom: "1.5rem" }}>
          Tài khoản này dùng chung cho web và game Unity.
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(380px, 1fr))", gap: "var(--space-lg)", alignItems: "start" }}>
          <section style={{ backgroundColor: "var(--color-bg-secondary)", padding: "var(--space-lg)", borderRadius: "var(--border-radius)", border: "1px solid var(--color-border)" }}>
            <h2 style={{ fontSize: "1.5rem", fontFamily: "var(--font-family-condensed)", marginBottom: "1.25rem", color: "var(--color-primary)", textAlign: "center" }}>
              Đăng Nhập
            </h2>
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
          </section>

          <section style={{ backgroundColor: "var(--color-bg-secondary)", padding: "var(--space-lg)", borderRadius: "var(--border-radius)", border: "1px solid var(--color-border)" }}>
            <h2 style={{ fontSize: "1.5rem", fontFamily: "var(--font-family-condensed)", marginBottom: "1.25rem", color: "var(--color-accent)", textAlign: "center" }}>
              Tạo Tài Khoản Mới
            </h2>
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
                <div style={{ color: "var(--color-success)", fontSize: "0.95rem", fontWeight: "500", textAlign: "center" }}>
                  {regSuccess}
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
          </section>
        </div>
      </div>
    </main>
  );
}