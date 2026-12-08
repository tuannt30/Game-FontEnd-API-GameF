"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { callApi, getToken, logout } from "../../lib/api";
import { formatVND, formatXu, formatDateTime } from "../../lib/format";
import { BANK_DEMO } from "../../lib/bank-demo";

const cardStyle = {
  backgroundColor: "var(--color-bg-secondary)",
  padding: "var(--space-md)",
  borderRadius: "var(--border-radius)",
  border: "1px solid var(--color-border)",
};

const STATUS = {
  Pending: { label: "Chờ duyệt", color: "var(--color-accent)" },
  Approved: { label: "Đã duyệt", color: "var(--color-success)" },
  Rejected: { label: "Từ chối", color: "var(--color-danger)" },
  Cancelled: { label: "Đã hủy", color: "var(--color-text-muted)" },
};

function statusInfo(status) {
  return STATUS[status] || { label: status, color: "var(--color-text-muted)" };
}

export default function NapTienPage() {
  const router = useRouter();

  const [account, setAccount] = useState(null);
  const [packages, setPackages] = useState([]);
  const [topups, setTopups] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [actionError, setActionError] = useState("");
  const [actionLoading, setActionLoading] = useState("");
  const [copied, setCopied] = useState(false);

  const pending = topups.find((t) => t.status === "Pending") || null;

  function handleAuthError(err) {
    if (err.status === 401) {
      logout();
      router.replace("/dang-nhap");
      return true;
    }
    return false;
  }

  async function loadAll() {
    setLoading(true);
    setLoadError("");
    setActionError("");
    try {
      const [acc, pkgs, orders] = await Promise.all([
        callApi("/api/accounts/me", "GET"),
        callApi("/api/topup-packages", "GET"),
        callApi("/api/topups", "GET"),
      ]);
      setAccount(acc);
      setPackages(Array.isArray(pkgs) ? pkgs : pkgs?.packages || []);
      setTopups(Array.isArray(orders) ? orders : orders?.topups || []);
    } catch (err) {
      if (handleAuthError(err)) return;
      setLoadError(err.message || "Không tải được dữ liệu nạp tiền.");
    } finally {
      setLoading(false);
    }
  }

  async function refreshTopups() {
    try {
      const orders = await callApi("/api/topups", "GET");
      setTopups(Array.isArray(orders) ? orders : orders?.topups || []);
    } catch (err) {
      handleAuthError(err);
    }
  }

  useEffect(() => {
    if (!getToken()) {
      router.replace("/dang-nhap");
      return;
    }
    loadAll();
  }, [router]);

  async function handleCreateTopup(pkg) {
    const pkgName = pkg.name;
    if (!window.confirm(`Tạo đơn nạp ${pkgName} - ${formatVND(pkg.price ?? pkg.priceVnd)}?`)) return;

    setActionLoading(`create-${pkg.id}`);
    setActionError("");
    try {
      await callApi("/api/topups", "POST", { packageId: pkg.id });
      await refreshTopups();
      const acc = await callApi("/api/accounts/me", "GET");
      setAccount(acc);
    } catch (err) {
      if (handleAuthError(err)) return;
      setActionError(err.message || "Tạo đơn nạp thất bại.");
    } finally {
      setActionLoading("");
    }
  }

  async function handleCancelTopup(order) {
    if (!window.confirm("Hủy đơn nạp này? Bạn có thể tạo đơn mới sau khi hủy.")) return;

    setActionLoading(`cancel-${order.id}`);
    setActionError("");
    try {
      await callApi(`/api/topups/${order.id}/cancel`, "PUT");
      await refreshTopups();
    } catch (err) {
      if (handleAuthError(err)) return;
      setActionError(err.message || "Hủy đơn thất bại.");
    } finally {
      setActionLoading("");
    }
  }

  async function handleCopyContent() {
    if (!pending?.transferContent) return;
    try {
      await navigator.clipboard.writeText(pending.transferContent);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (e) {
      setCopied(false);
    }
  }

  return (
    <main style={{ padding: "var(--space-xl) 0", minHeight: "80vh" }}>
      <div className="container" style={{ display: "flex", flexDirection: "column", gap: "var(--space-lg)" }}>
        <div style={{ ...cardStyle, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem" }}>
          <div>
            <h1 style={{ fontSize: "2rem", fontFamily: "var(--font-family-condensed)" }}>Nạp Xu</h1>
            <p style={{ color: "var(--color-text-muted)", fontSize: "0.9rem", marginTop: "0.25rem" }}>
              Số dư: <strong style={{ color: "var(--color-accent)" }}>{formatXu(account?.balance ?? account?.xu ?? account?.balanceXu ?? 0)}</strong>
              {account?.accountCode && <span> · Mã TK: <code style={{ fontFamily: "monospace" }}>{account.accountCode}</code></span>}
            </p>
          </div>
          <button
            onClick={loadAll}
            disabled={loading}
            style={{ backgroundColor: "var(--color-primary)", color: "#fff", padding: "0.5rem 1.25rem", borderRadius: "var(--border-radius)", fontWeight: "600", border: "none", cursor: loading ? "not-allowed" : "pointer", opacity: loading ? 0.7 : 1 }}
          >
            {loading ? "Đang tải..." : "Làm mới"}
          </button>
        </div>

        {loading && <div style={{ color: "var(--color-text-muted)" }}>Đang tải dữ liệu...</div>}

        {loadError && (
          <div style={{ ...cardStyle, borderColor: "var(--color-danger)", textAlign: "center" }}>
            <p style={{ color: "var(--color-danger)", marginBottom: "1rem" }}>{loadError}</p>
            <button onClick={loadAll} style={{ backgroundColor: "var(--color-primary)", color: "#fff", padding: "0.5rem 1.5rem", borderRadius: "var(--border-radius)", border: "none", fontWeight: "600", cursor: "pointer" }}>
              Thử lại
            </button>
          </div>
        )}

        {!loading && !loadError && (
          <>
            {actionError && (
              <div style={{ ...cardStyle, borderColor: "var(--color-danger)", color: "var(--color-danger)" }}>{actionError}</div>
            )}

            <section>
              <h2 style={{ fontSize: "1.6rem", fontFamily: "var(--font-family-condensed)", marginBottom: "1rem" }}>Chọn Gói Nạp</h2>
              {pending && (
                <p style={{ color: "var(--color-accent)", fontSize: "0.9rem", marginBottom: "1rem" }}>
                  Bạn đang có đơn chờ duyệt — hoàn tất hoặc hủy đơn trước khi tạo đơn mới.
                </p>
              )}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "var(--space-md)" }}>
                {packages.map((pkg) => {
                  const totalXu = (pkg.xu ?? 0) + (pkg.bonusXu ?? 0);
                  return (
                    <div key={pkg.id} style={{ ...cardStyle, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                      <div>
                        <h3 style={{ fontSize: "1.4rem", fontFamily: "var(--font-family-condensed)", marginBottom: "0.5rem" }}>{pkg.name}</h3>
                        <div style={{ fontSize: "1.8rem", color: "var(--color-primary)", fontWeight: "700", marginBottom: "0.75rem" }}>{formatVND(pkg.priceVnd)}</div>
                        <p style={{ color: "var(--color-text-muted)", marginBottom: "0.5rem" }}>
                          {formatXu(pkg.xu ?? 0)}
                          {pkg.bonusXu > 0 && <span style={{ color: "var(--color-accent)" }}> + {formatXu(pkg.bonusXu)} thưởng</span>}
                        </p>
                        <p style={{ marginBottom: "1.25rem" }}>Tổng: <strong>{formatXu(totalXu)}</strong></p>
                      </div>
                      <button
                        onClick={() => handleCreateTopup(pkg)}
                        disabled={!!pending || !!actionLoading}
                        style={{ backgroundColor: "var(--color-primary)", color: "#fff", padding: "0.75rem", borderRadius: "var(--border-radius)", fontWeight: "600", border: "none", cursor: pending || actionLoading ? "not-allowed" : "pointer", opacity: pending || actionLoading ? 0.5 : 1 }}
                      >
                        {actionLoading === `create-${pkg.id}` ? "Đang tạo..." : "Chọn gói này"}
                      </button>
                    </div>
                  );
                })}
              </div>
            </section>

            {pending && (
              <section style={{ ...cardStyle, borderColor: "var(--color-accent)" }}>
                <h2 style={{ fontSize: "1.5rem", fontFamily: "var(--font-family-condensed)", marginBottom: "0.75rem", color: "var(--color-accent)" }}>
                  Hướng Dẫn Chuyển Khoản <span style={{ fontSize: "0.8rem", backgroundColor: "var(--color-danger)", color: "#fff", padding: "0.2rem 0.6rem", borderRadius: "20px", verticalAlign: "middle" }}>DEMO - không chuyển tiền thật</span>
                </h2>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "1rem", marginTop: "1rem" }}>
                  <div>
                    <span style={{ color: "var(--color-text-muted)", fontSize: "0.85rem" }}>Ngân hàng</span>
                    <div style={{ fontWeight: "600" }}>{BANK_DEMO.bankName}</div>
                  </div>
                  <div>
                    <span style={{ color: "var(--color-text-muted)", fontSize: "0.85rem" }}>Số tài khoản</span>
                    <div style={{ fontWeight: "600", fontFamily: "monospace" }}>{BANK_DEMO.accountNumber}</div>
                  </div>
                  <div>
                    <span style={{ color: "var(--color-text-muted)", fontSize: "0.85rem" }}>Chủ tài khoản</span>
                    <div style={{ fontWeight: "600" }}>{BANK_DEMO.accountName}</div>
                  </div>
                  <div>
                    <span style={{ color: "var(--color-text-muted)", fontSize: "0.85rem" }}>Số tiền</span>
                    <div style={{ fontWeight: "600", color: "var(--color-accent)" }}>{formatVND(pending.amount)}</div>
                  </div>
                </div>

                <div style={{ marginTop: "1.25rem" }}>
                  <span style={{ color: "var(--color-text-muted)", fontSize: "0.85rem", display: "block", marginBottom: "0.5rem" }}>Nội dung chuyển khoản</span>
                  <div style={{ display: "flex", gap: "0.75rem", alignItems: "center", flexWrap: "wrap" }}>
                    <code style={{ fontSize: "1.4rem", fontFamily: "monospace", color: "var(--color-accent)", wordBreak: "break-all" }}>{pending.transferContent}</code>
                    <button
                      onClick={handleCopyContent}
                      style={{ backgroundColor: "var(--color-primary)", color: "#fff", padding: "0.4rem 1rem", borderRadius: "var(--border-radius)", border: "none", fontWeight: "600", cursor: "pointer" }}
                    >
                      {copied ? "Đã chép" : "Sao chép"}
                    </button>
                  </div>
                </div>

                <p style={{ color: "var(--color-text-muted)", fontSize: "0.9rem", marginTop: "1.25rem" }}>
                  Xu sẽ được cộng vào tài khoản sau khi quản trị viên xác nhận đơn nạp.
                </p>

                <button
                  onClick={() => handleCancelTopup(pending)}
                  disabled={!!actionLoading}
                  style={{ marginTop: "1rem", backgroundColor: "transparent", color: "var(--color-danger)", border: "1px solid var(--color-danger)", padding: "0.5rem 1.25rem", borderRadius: "var(--border-radius)", fontWeight: "600", cursor: actionLoading ? "not-allowed" : "pointer" }}
                >
                  Hủy đơn
                </button>
              </section>
            )}

            <section>
              <h2 style={{ fontSize: "1.6rem", fontFamily: "var(--font-family-condensed)", marginBottom: "1rem" }}>Lịch Sử Đơn Nạp</h2>
              {topups.length === 0 ? (
                <div style={{ ...cardStyle, color: "var(--color-text-muted)", textAlign: "center" }}>Chưa có đơn nạp nào.</div>
              ) : (
                <div style={{ overflowX: "auto", ...cardStyle, padding: 0 }}>
                  <table style={{ width: "100%", borderCollapse: "collapse", minWidth: "760px" }}>
                    <thead>
                      <tr style={{ backgroundColor: "var(--color-bg-card)", textAlign: "left", borderBottom: "1px solid var(--color-border)" }}>
                        <th style={{ padding: "0.85rem" }}>Mã đơn</th>
                        <th style={{ padding: "0.85rem" }}>Gói</th>
                        <th style={{ padding: "0.85rem", textAlign: "right" }}>Số tiền</th>
                        <th style={{ padding: "0.85rem", textAlign: "right" }}>Xu</th>
                        <th style={{ padding: "0.85rem" }}>Trạng thái</th>
                        <th style={{ padding: "0.85rem" }}>Thời gian tạo</th>
                        <th style={{ padding: "0.85rem" }}>Ghi chú</th>
                      </tr>
                    </thead>
                    <tbody>
                      {topups.map((t) => {
                        const st = statusInfo(t.status);
                        return (
                          <tr key={t.id} style={{ borderBottom: "1px solid var(--color-border)" }}>
                            <td style={{ padding: "0.85rem", fontFamily: "monospace" }}>{t.code || t.transferContent || t.id}</td>
                            <td style={{ padding: "0.85rem" }}>{t.packageName}</td>
                            <td style={{ padding: "0.85rem", textAlign: "right" }}>{formatVND(t.amount)}</td>
                            <td style={{ padding: "0.85rem", textAlign: "right" }}>{formatXu(t.xuReceived ?? t.xu ?? 0)}</td>
                            <td style={{ padding: "0.85rem" }}>
                              <span style={{ color: st.color, fontWeight: "600" }}>{st.label}</span>
                            </td>
                            <td style={{ padding: "0.85rem" }}>{formatDateTime(t.createdAt)}</td>
                            <td style={{ padding: "0.85rem", color: "var(--color-text-muted)" }}>{t.note || "—"}</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          </>
        )}
      </div>
    </main>
  );
}
