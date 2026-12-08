"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { callApi, getToken, logout } from "../../lib/api";
import { formatXu, formatDateTime } from "../../lib/format";

const inputStyle = {
  width: "100%",
  padding: "0.75rem",
  borderRadius: "var(--border-radius)",
  border: "1px solid var(--color-border)",
  backgroundColor: "var(--color-bg-primary)",
  color: "var(--color-text-main)",
};

const cardStyle = {
  backgroundColor: "var(--color-bg-secondary)",
  padding: "var(--space-md)",
  borderRadius: "var(--border-radius)",
  border: "1px solid var(--color-border)",
};

export default function TaiKhoanPage() {
  const router = useRouter();

  const [account, setAccount] = useState(null);
  const [accountState, setAccountState] = useState("loading");
  const [accountError, setAccountError] = useState("");
  const [copied, setCopied] = useState(false);

  const [pwdCurrent, setPwdCurrent] = useState("");
  const [pwdNew, setPwdNew] = useState("");
  const [pwdConfirm, setPwdConfirm] = useState("");
  const [pwdLoading, setPwdLoading] = useState(false);
  const [pwdError, setPwdError] = useState("");
  const [pwdSuccess, setPwdSuccess] = useState("");

  const [classes, setClasses] = useState([]);
  const [characters, setCharacters] = useState([]);
  const [charState, setCharState] = useState("loading");
  const [charError, setCharError] = useState("");
  const [charName, setCharName] = useState("");
  const [charClassId, setCharClassId] = useState("");
  const [creating, setCreating] = useState(false);
  const [createError, setCreateError] = useState("");

  function handleAuthError(err) {
    if (err.status === 401) {
      logout();
      router.replace("/dang-nhap");
      return true;
    }
    return false;
  }

  async function fetchAccount() {
    setAccountState("loading");
    setAccountError("");
    try {
      const data = await callApi("/api/accounts/me", "GET");
      setAccount(data);
      setAccountState("success");
    } catch (err) {
      if (handleAuthError(err)) return;
      setAccountState("error");
      setAccountError(err.message || "Không tải được thông tin tài khoản.");
    }
  }

  async function fetchClasses() {
    try {
      const data = await callApi("/api/classes", "GET");
      const list = Array.isArray(data) ? data : data?.classes || [];
      setClasses(list);
      if (list.length > 0) setCharClassId((prev) => prev || String(list[0].id));
    } catch (err) {
      handleAuthError(err);
    }
  }

  async function fetchCharacters() {
    setCharState("loading");
    setCharError("");
    try {
      const data = await callApi("/api/characters", "GET");
      const list = Array.isArray(data) ? data : data?.characters || [];
      setCharacters(list);
      setCharState(list.length === 0 ? "empty" : "success");
    } catch (err) {
      if (handleAuthError(err)) return;
      setCharState("error");
      setCharError(err.message || "Không tải được danh sách nhân vật.");
    }
  }

  useEffect(() => {
    if (!getToken()) {
      router.replace("/dang-nhap");
      return;
    }
    fetchAccount();
    fetchClasses();
    fetchCharacters();
  }, [router]);

  async function handleCopyCode() {
    if (!account?.accountCode) return;
    try {
      await navigator.clipboard.writeText(account.accountCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (e) {
      setCopied(false);
    }
  }

  async function handleChangePassword(e) {
    e.preventDefault();
    setPwdError("");
    setPwdSuccess("");

    if (pwdNew !== pwdConfirm) {
      setPwdError("Mật khẩu nhập lại không khớp.");
      return;
    }

    setPwdLoading(true);
    try {
      await callApi("/api/accounts/me/password", "PUT", {
        currentPassword: pwdCurrent,
        newPassword: pwdNew,
      });
      setPwdSuccess("Đã đổi mật khẩu");
      setPwdCurrent("");
      setPwdNew("");
      setPwdConfirm("");
    } catch (err) {
      if (handleAuthError(err)) return;
      setPwdError(err.message || "Đổi mật khẩu thất bại.");
    } finally {
      setPwdLoading(false);
    }
  }

  async function handleCreateCharacter(e) {
    e.preventDefault();
    setCreating(true);
    setCreateError("");
    try {
      await callApi("/api/characters", "POST", {
        name: charName.trim(),
        classId: Number(charClassId),
      });
      setCharName("");
      await fetchCharacters();
    } catch (err) {
      if (handleAuthError(err)) return;
      setCreateError(err.message || "Tạo nhân vật thất bại.");
    } finally {
      setCreating(false);
    }
  }

  async function handleDeleteCharacter(c) {
    const id = c.id;
    if (!window.confirm(`Xóa nhân vật ${c.name}? Không khôi phục được.`)) return;
    try {
      await callApi(`/api/characters/${id}`, "DELETE");
      setCharacters((prev) => {
        const next = prev.filter((x) => x.id !== id);
        if (next.length === 0) setCharState("empty");
        return next;
      });
    } catch (err) {
      if (handleAuthError(err)) return;
      alert(`Xóa thất bại: ${err.message}`);
    }
  }

  function classNameOf(c) {
    const found = classes.find((cls) => cls.id === c.classId);
    return c.className || c.class || found?.name || "—";
  }

  return (
    <main style={{ padding: "var(--space-xl) 0", minHeight: "80vh" }}>
      <div className="container" style={{ display: "flex", flexDirection: "column", gap: "var(--space-lg)" }}>
        <h1 style={{ fontSize: "2.5rem", fontFamily: "var(--font-family-condensed)" }}>Tài Khoản Của Bạn</h1>

        {accountState === "loading" && <div style={{ color: "var(--color-text-muted)" }}>Đang tải thông tin tài khoản...</div>}

        {accountState === "error" && (
          <div style={{ ...cardStyle, borderColor: "var(--color-danger)", textAlign: "center" }}>
            <p style={{ color: "var(--color-danger)", marginBottom: "1rem" }}>{accountError}</p>
            <button onClick={fetchAccount} style={{ backgroundColor: "var(--color-primary)", color: "#fff", padding: "0.5rem 1.5rem", borderRadius: "var(--border-radius)", border: "none", fontWeight: "600", cursor: "pointer" }}>
              Thử lại
            </button>
          </div>
        )}

        {accountState === "success" && account && (
          <section style={cardStyle}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "1rem" }}>
              <div>
                <span style={{ color: "var(--color-text-muted)", fontSize: "0.85rem" }}>Tên đăng nhập</span>
                <div style={{ fontWeight: "600", fontSize: "1.1rem" }}>{account.username}</div>
              </div>
              <div>
                <span style={{ color: "var(--color-text-muted)", fontSize: "0.85rem" }}>Vai trò</span>
                <div style={{ fontWeight: "600" }}>{account.role}</div>
              </div>
              <div>
                <span style={{ color: "var(--color-text-muted)", fontSize: "0.85rem" }}>Số dư</span>
                <div style={{ fontWeight: "600", color: "var(--color-accent)" }}>{formatXu(account.balance ?? account.xu ?? account.balanceXu ?? 0)}</div>
              </div>
              <div>
                <span style={{ color: "var(--color-text-muted)", fontSize: "0.85rem" }}>Ngày tạo</span>
                <div>{formatDateTime(account.createdAt)}</div>
              </div>
            </div>

            <div style={{ marginTop: "1.25rem", paddingTop: "1.25rem", borderTop: "1px solid var(--color-border)" }}>
              <span style={{ color: "var(--color-text-muted)", fontSize: "0.85rem", display: "block", marginBottom: "0.5rem" }}>Mã tài khoản</span>
              <div style={{ display: "flex", gap: "0.75rem", alignItems: "center", flexWrap: "wrap" }}>
                <code style={{ fontSize: "1.6rem", fontFamily: "monospace", letterSpacing: "1px", color: "var(--color-accent)", wordBreak: "break-all" }}>
                  {account.accountCode}
                </code>
                <button
                  onClick={handleCopyCode}
                  style={{ backgroundColor: "var(--color-primary)", color: "#fff", padding: "0.4rem 1rem", borderRadius: "var(--border-radius)", border: "none", fontWeight: "600", cursor: "pointer" }}
                >
                  {copied ? "Đã chép" : "Sao chép"}
                </button>
              </div>
            </div>

            <div style={{ marginTop: "1.25rem" }}>
              <Link href="/nap-tien" style={{ backgroundColor: "var(--color-accent)", color: "#0f172a", padding: "0.6rem 1.5rem", borderRadius: "var(--border-radius)", fontWeight: "700", display: "inline-block" }}>
                Nạp thêm
              </Link>
            </div>
          </section>
        )}

        <section style={cardStyle}>
          <h2 style={{ fontSize: "1.5rem", fontFamily: "var(--font-family-condensed)", marginBottom: "1rem", color: "var(--color-primary)" }}>Đổi Mật Khẩu</h2>
          <form onSubmit={handleChangePassword} style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "1rem", alignItems: "end" }}>
            <div>
              <label style={{ display: "block", marginBottom: "0.5rem", fontWeight: "500" }}>Mật khẩu hiện tại</label>
              <input type="password" required value={pwdCurrent} onChange={(e) => setPwdCurrent(e.target.value)} style={inputStyle} />
            </div>
            <div>
              <label style={{ display: "block", marginBottom: "0.5rem", fontWeight: "500" }}>Mật khẩu mới (6–100 ký tự)</label>
              <input type="password" required minLength={6} maxLength={100} value={pwdNew} onChange={(e) => setPwdNew(e.target.value)} style={inputStyle} />
            </div>
            <div>
              <label style={{ display: "block", marginBottom: "0.5rem", fontWeight: "500" }}>Nhập lại mật khẩu mới</label>
              <input type="password" required minLength={6} maxLength={100} value={pwdConfirm} onChange={(e) => setPwdConfirm(e.target.value)} style={inputStyle} />
            </div>
            <div>
              <button type="submit" disabled={pwdLoading} style={{ width: "100%", backgroundColor: "var(--color-primary)", color: "#fff", padding: "0.75rem", borderRadius: "var(--border-radius)", fontWeight: "600", border: "none", cursor: pwdLoading ? "not-allowed" : "pointer", opacity: pwdLoading ? 0.7 : 1 }}>
                {pwdLoading ? "Đang lưu..." : "Đổi mật khẩu"}
              </button>
            </div>
          </form>
          {pwdError && <p style={{ color: "var(--color-danger)", marginTop: "0.75rem" }}>{pwdError}</p>}
          {pwdSuccess && <p style={{ color: "var(--color-success)", marginTop: "0.75rem" }}>{pwdSuccess}</p>}
        </section>

        <section>
          <div style={cardStyle}>
            <h2 style={{ fontSize: "1.5rem", fontFamily: "var(--font-family-condensed)", marginBottom: "1rem", color: "var(--color-primary)" }}>Tạo Nhân Vật Mới</h2>
            <form onSubmit={handleCreateCharacter} style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "1rem", alignItems: "end" }}>
              <div>
                <label style={{ display: "block", marginBottom: "0.5rem", fontWeight: "500" }}>Tên nhân vật (2-50 ký tự)</label>
                <input type="text" required minLength={2} maxLength={50} value={charName} onChange={(e) => setCharName(e.target.value)} style={inputStyle} placeholder="Nhập tên nhân vật" />
              </div>
              <div>
                <label style={{ display: "block", marginBottom: "0.5rem", fontWeight: "500" }}>Lớp nhân vật</label>
                <select value={charClassId} onChange={(e) => setCharClassId(e.target.value)} style={inputStyle}>
                  {classes.length === 0 && <option value="">Đang tải lớp...</option>}
                  {classes.map((cls) => (
                    <option key={cls.id} value={cls.id}>{cls.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <button type="submit" disabled={creating || classes.length === 0} style={{ width: "100%", backgroundColor: "var(--color-primary)", color: "#fff", padding: "0.75rem", borderRadius: "var(--border-radius)", fontWeight: "600", border: "none", cursor: creating ? "not-allowed" : "pointer", opacity: creating || classes.length === 0 ? 0.7 : 1 }}>
                  {creating ? "Đang tạo..." : "Tạo Nhân Vật"}
                </button>
              </div>
            </form>
            {createError && <p style={{ color: "var(--color-danger)", marginTop: "0.75rem" }}>{createError}</p>}
          </div>
        </section>

        <section>
          <h2 style={{ fontSize: "1.75rem", fontFamily: "var(--font-family-condensed)", marginBottom: "1rem" }}>Danh Sách Nhân Vật</h2>

          {charState === "loading" && <div style={{ color: "var(--color-text-muted)" }}>Đang tải danh sách nhân vật...</div>}

          {charState === "error" && (
            <div style={{ ...cardStyle, borderColor: "var(--color-danger)", textAlign: "center" }}>
              <p style={{ color: "var(--color-danger)", marginBottom: "1rem" }}>{charError}</p>
              <button onClick={fetchCharacters} style={{ backgroundColor: "var(--color-primary)", color: "#fff", padding: "0.5rem 1.5rem", borderRadius: "var(--border-radius)", border: "none", fontWeight: "600", cursor: "pointer" }}>
                Thử lại
              </button>
            </div>
          )}

          {charState === "empty" && <div style={{ ...cardStyle, textAlign: "center", color: "var(--color-text-muted)" }}>Chưa có nhân vật nào. Tạo nhân vật đầu tiên ở form phía trên.</div>}

          {charState === "success" && (
            <div style={{ overflowX: "auto", ...cardStyle, padding: 0 }}>
              <table style={{ width: "100%", borderCollapse: "collapse", minWidth: "640px" }}>
                <thead>
                  <tr style={{ backgroundColor: "var(--color-bg-card)", textAlign: "left", borderBottom: "1px solid var(--color-border)" }}>
                    <th style={{ padding: "1rem" }}>Tên</th>
                    <th style={{ padding: "1rem" }}>Lớp</th>
                    <th style={{ padding: "1rem", textAlign: "right" }}>Cấp</th>
                    <th style={{ padding: "1rem", textAlign: "right" }}>HP</th>
                    <th style={{ padding: "1rem", textAlign: "right" }}>Công</th>
                    <th style={{ padding: "1rem", textAlign: "right" }}>Thủ</th>
                    <th style={{ padding: "1rem", textAlign: "right" }}>Hành động</th>
                  </tr>
                </thead>
                <tbody>
                  {characters.map((c) => (
                    <tr key={c.id} style={{ borderBottom: "1px solid var(--color-border)" }}>
                      <td style={{ padding: "1rem", fontWeight: "600" }}>{c.name}</td>
                      <td style={{ padding: "1rem" }}>{classNameOf(c)}</td>
                      <td style={{ padding: "1rem", textAlign: "right" }}>{c.level}</td>
                      <td style={{ padding: "1rem", textAlign: "right" }}>{c.hp}</td>
                      <td style={{ padding: "1rem", textAlign: "right" }}>{c.attack}</td>
                      <td style={{ padding: "1rem", textAlign: "right" }}>{c.defense}</td>
                      <td style={{ padding: "1rem", textAlign: "right" }}>
                        <button
                          onClick={() => handleDeleteCharacter(c)}
                          style={{ backgroundColor: "var(--color-danger)", color: "#fff", border: "none", padding: "0.4rem 0.8rem", borderRadius: "var(--border-radius)", fontWeight: "600", cursor: "pointer", fontSize: "0.9rem" }}
                        >
                          Xóa
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
