"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { callApi, getToken, getRole, logout } from "../../lib/api";
import { formatVND, formatXu, formatDateTime } from "../../lib/format";

const cardStyle = {
  backgroundColor: "var(--color-bg-secondary)",
  padding: "var(--space-md)",
  borderRadius: "var(--border-radius)",
  border: "1px solid var(--color-border)",
};

export default function QuanTriPage() {
  const router = useRouter();
  const [tab, setTab] = useState("topups"); // "topups" | "accounts" | "characters"
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [topups, setTopups] = useState([]);
  const [topupStatus, setTopupStatus] = useState("Pending");

  const [accounts, setAccounts] = useState([]);
  const [characters, setCharacters] = useState([]);

  async function handleAuthError(err) {
    if (err.status === 401 || err.status === 403) {
      if (err.status === 401) logout();
      return true;
    }
    return false;
  }

  async function fetchData() {
    setLoading(true);
    setError("");
    try {
      if (tab === "topups") {
        const data = await callApi(`/api/admin/topups?status=${topupStatus}`, "GET");
        setTopups(Array.isArray(data) ? data : data?.topups || []);
      } else if (tab === "accounts") {
        const data = await callApi("/api/admin/accounts", "GET");
        setAccounts(Array.isArray(data) ? data : data?.accounts || []);
      } else if (tab === "characters") {
        const data = await callApi("/api/admin/characters", "GET");
        setCharacters(Array.isArray(data) ? data : data?.characters || []);
      }
    } catch (err) {
      if (await handleAuthError(err)) {
        if (err.status === 401) router.replace("/dang-nhap");
        else setError("Bạn không có quyền truy cập trang này.");
        return;
      }
      setError(err.message || "Tải dữ liệu thất bại.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (getRole() !== "Admin") {
      router.replace("/");
      return;
    }
    fetchData();
  }, [tab, topupStatus]);

  async function handleTopupAction(id, action, amount, content, user, xu) {
    const confirmMsg = action === "approve" 
      ? `Duyệt đơn nạp cho ${user}? ${amount} VNĐ -> ${xu} Xu? Nội dung: ${content}`
      : `Từ chối đơn nạp cho ${user}?`;
    
    if (action === "reject") {
      const note = prompt("Lý do từ chối?");
      if (note === null) return;
      try {
        await callApi(`/api/admin/topups/${id}/reject`, "PUT", { note });
        fetchData();
      } catch (e) { alert(e.message); }
    } else {
      if (!confirm(confirmMsg)) return;
      try {
        await callApi(`/api/admin/topups/${id}/approve`, "PUT");
        fetchData();
      } catch (e) { alert(e.message); }
    }
  }

  async function handleDeleteChar(id, name) {
    if (!confirm(`Xóa nhân vật ${name}?`)) return;
    try {
      await callApi(`/api/admin/characters/${id}`, "DELETE");
      fetchData();
    } catch (e) { alert(e.message); }
  }

  return (
    <main style={{ padding: "var(--space-xl) 0", minHeight: "80vh" }}>
      <div className="container">
        <h1 style={{ fontSize: "2.5rem", fontFamily: "var(--font-family-condensed)", marginBottom: "1rem" }}>Trang Quản Trị</h1>
        <div style={{ display: "flex", gap: "1rem", marginBottom: "var(--space-md)" }}>
          {["topups", "accounts", "characters"].map((t) => (
            <button key={t} onClick={() => setTab(t)} style={{ padding: "0.5rem 1rem", border: "none", backgroundColor: tab === t ? "var(--color-primary)" : "var(--color-bg-card)", color: "#fff", borderRadius: "var(--border-radius)", fontWeight: "600", cursor: "pointer" }}>
              {t === "topups" ? "Đơn nạp" : t === "accounts" ? "Tài khoản" : "Nhân vật"}
            </button>
          ))}
        </div>

        {error && <div style={{ color: "var(--color-danger)", marginBottom: "1rem" }}>{error}</div>}
        
        {loading && <div>Đang tải...</div>}

        {!loading && tab === "topups" && (
          <div style={cardStyle}>
            <select value={topupStatus} onChange={(e) => setTopupStatus(e.target.value)} style={{ padding: "0.5rem", marginBottom: "1rem" }}>
              {["Pending", "Approved", "Rejected", "Cancelled", "All"].map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
            <div style={{ overflowX: "auto" }}>
              <table style={{ width: "100%", borderCollapse: "collapse" }}>
                <thead><tr style={{ textAlign: "left" }}><th>Mã</th><th>User</th><th>Gói</th><th>Số tiền</th><th>Xu</th><th>Thời gian</th><th>Thao tác</th></tr></thead>
                <tbody>
                  {topups.map((t) => (
                    <tr key={t.id} style={{ borderBottom: "1px solid var(--color-border)" }}>
                      <td>{t.code || t.id}</td>
                      <td>{t.username}</td>
                      <td>{t.packageName}</td>
                      <td>{formatVND(t.amount)}</td>
                      <td>{formatXu(t.xuReceived ?? t.xu ?? 0)}</td>
                      <td>{formatDateTime(t.createdAt)}</td>
                      <td>
                        {t.status === "Pending" && (
                          <>
                            <button onClick={() => handleTopupAction(t.id, "approve", t.amount, t.transferContent, t.username, t.xuReceived ?? t.xu ?? 0)} style={{ color: "var(--color-success)" }}>Duyệt</button>
                            <button onClick={() => handleTopupAction(t.id, "reject", t.amount, t.transferContent, t.username, t.xuReceived ?? t.xu ?? 0)} style={{ color: "var(--color-danger)", marginLeft: "0.5rem" }}>Từ chối</button>
                          </>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {!loading && tab === "accounts" && (
          <div style={cardStyle}>
            <table style={{ width: "100%" }}>
              <thead><tr style={{ textAlign: "left" }}><th>ID</th><th>User</th><th>Vai trò</th><th>Số dư</th><th>Số nhân vật</th></tr></thead>
              <tbody>
                {accounts.map((a) => (
                  <tr key={a.id} style={{ borderBottom: "1px solid var(--color-border)" }}><td>{a.id}</td><td>{a.username}</td><td>{a.role}</td><td>{formatXu(a.balance ?? a.xu ?? 0)}</td><td>{a.characterCount ?? a.charCount ?? 0}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        
        {!loading && tab === "characters" && (
          <div style={cardStyle}>
            <table style={{ width: "100%" }}>
              <thead><tr style={{ textAlign: "left" }}><th>ID</th><th>Tên</th><th>Lớp</th><th>Cấp</th><th>Chủ</th><th>Thao tác</th></tr></thead>
              <tbody>
                {characters.map((c) => (
                  <tr key={c.id} style={{ borderBottom: "1px solid var(--color-border)" }}><td>{c.id}</td><td>{c.name}</td><td>{c.className}</td><td>{c.level}</td><td>{c.ownerUsername ?? c.username}</td><td><button onClick={() => handleDeleteChar(c.id, c.name)} style={{ color: "var(--color-danger)" }}>Xóa</button></td></tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </main>
  );
}
