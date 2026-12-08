"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { callApi } from "../lib/api";
import { formatVND, formatXu } from "../lib/format";

export default function PackageTable() {
  const [packages, setPackages] = useState([]);
  const [state, setState] = useState("loading"); // "loading" | "error" | "success"
  const [errorMsg, setErrorMsg] = useState("");

  async function fetchPackages() {
    setState("loading");
    setErrorMsg("");
    try {
      const data = await callApi("/api/topup-packages", "GET");
      const list = Array.isArray(data) ? data : data?.packages || [];
      setPackages(list);
      setState("success");
    } catch (err) {
      setState("error");
      setErrorMsg(err.message || "Chưa tải được bảng giá, hãy thử lại sau");
    }
  }

  useEffect(() => {
    fetchPackages();
  }, []);

  return (
    <section id="goi-nap" style={{ padding: "var(--space-xl) 0", backgroundColor: "var(--color-bg-secondary)" }}>
      <div className="container">
        <div style={{ textAlign: "center", maxWidth: "700px", margin: "0 auto var(--space-lg)" }}>
          <h2 style={{ fontSize: "2.5rem", fontFamily: "var(--font-family-condensed)", marginBottom: "1rem" }}>Bảng Giá Gói Nạp Xu</h2>
          <p style={{ color: "var(--color-text-muted)", fontSize: "1.1rem" }}>
            Nạp Xu để mở khóa tính năng đặc biệt và gia tăng sức mạnh anh hùng trong thế giới Valoria.
          </p>
        </div>

        {state === "loading" && (
          <div style={{ padding: "3rem", textAlign: "center", color: "var(--color-text-muted)" }}>
            Đang tải bảng giá gói nạp...
          </div>
        )}

        {state === "error" && (
          <div style={{ padding: "2rem", backgroundColor: "var(--color-bg-card)", borderRadius: "var(--border-radius)", textAlign: "center", border: "1px solid var(--color-danger)" }}>
            <p style={{ color: "var(--color-danger)", marginBottom: "1rem" }}>{errorMsg}</p>
            <button
              onClick={fetchPackages}
              style={{ backgroundColor: "var(--color-primary)", color: "#fff", padding: "0.5rem 1.5rem", borderRadius: "var(--border-radius)", border: "none", fontWeight: "600", cursor: "pointer" }}
            >
              Thử lại
            </button>
          </div>
        )}

        {state === "success" && (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "var(--space-md)", marginBottom: "2rem" }}>
            {packages.map((pkg) => {
              const pkgId = pkg.id || pkg.packageId;
              const pkgName = pkg.name || pkg.packageName || "Gói Xu";
              const priceVnd = pkg.priceVnd ?? pkg.price ?? 0;
              const xuAmount = pkg.xuAmount ?? pkg.xu ?? 0;
              const bonusXu = pkg.bonusXu ?? pkg.bonus ?? 0;
              const totalXu = xuAmount + bonusXu;

              return (
                <div key={pkgId} style={{ backgroundColor: "var(--color-bg-card)", borderRadius: "var(--border-radius)", padding: "var(--space-md)", border: "1px solid var(--color-border)", display: "flex", flexDirection: "column", justifyContent: "space-between", position: "relative" }}>
                  {bonusXu > 0 && (
                    <span style={{ position: "absolute", top: "-12px", right: "20px", backgroundColor: "var(--color-accent)", color: "#0f172a", fontSize: "0.75rem", fontWeight: "700", padding: "0.25rem 0.75rem", borderRadius: "20px", textTransform: "uppercase" }}>
                      Thưởng +{formatXu(bonusXu)}
                    </span>
                  )}
                  <div>
                    <h3 style={{ fontSize: "1.5rem", fontFamily: "var(--font-family-condensed)", marginBottom: "0.5rem", color: "var(--color-text-main)" }}>
                      {pkgName}
                    </h3>
                    <div style={{ fontSize: "2rem", fontFamily: "var(--font-family-condensed)", color: "var(--color-primary)", fontWeight: "700", marginBottom: "1rem" }}>
                      {formatVND(priceVnd)}
                    </div>
                    <div style={{ color: "var(--color-text-muted)", fontSize: "0.95rem", marginBottom: "1.5rem" }}>
                      Nhận ngay: <strong style={{ color: "var(--color-text-main)" }}>{formatXu(totalXu)}</strong>
                      {bonusXu > 0 && <span style={{ display: "block", fontSize: "0.85rem", color: "var(--color-accent)" }}>(Gồm {formatXu(xuAmount)} gốc + {formatXu(bonusXu)} thưởng)</span>}
                    </div>
                  </div>
                  <Link
                    href="/nap-tien"
                    style={{ backgroundColor: "var(--color-primary)", color: "#fff", textAlign: "center", padding: "0.75rem", borderRadius: "var(--border-radius)", fontWeight: "600", display: "block" }}
                  >
                    Nạp ngay
                  </Link>
                </div>
              );
            })}
          </div>
        )}

        <div style={{ textAlign: "center", color: "var(--color-text-muted)", fontSize: "0.9rem", fontStyle: "italic" }}>
          &quot;Bản demo phục vụ học tập - không thu tiền thật.&quot;
        </div>
      </div>
    </section>
  );
}
