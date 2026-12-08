"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { callApi } from "../lib/api";

export default function ClassStats() {
  const [classes, setClasses] = useState([]);
  const [state, setState] = useState("loading"); // "loading" | "error" | "success"
  const [errorMsg, setErrorMsg] = useState("");

  async function fetchClasses() {
    setState("loading");
    setErrorMsg("");
    try {
      const data = await callApi("/api/classes", "GET");
      const list = Array.isArray(data) ? data : data?.classes || [];
      setClasses(list);
      setState("success");
    } catch (err) {
      setState("error");
      setErrorMsg(err.message || "Không thể tải danh sách lớp nhân vật.");
    }
  }

  useEffect(() => {
    fetchClasses();
  }, []);

  const defaultImages = {
    Warrior: "/images/warrior.svg",
    Mage: "/images/mage.svg",
    Archer: "/images/archer.svg",
  };

  const defaultDescriptions = {
    Warrior: "Sở hữu sức mạnh thể chất vượt trội và khả năng phòng thủ kiên cố, luôn tiên phong gánh chịu sát thương ở tuyến đầu.",
    Mage: "Bậc thầy thao túng các nguyên tố tự nhiên, gây sát thương diện rộng khủng khiếp từ khoảng cách an toàn.",
    Archer: "Tốc độ nhanh như chớp cùng khả năng bách phát bách trúng, chuyên kết liễu mục tiêu đơn lẻ với sát thương chí mạng.",
  };

  return (
    <section id="lop" style={{ padding: "var(--space-xl) 0" }}>
      <div className="container">
        <div style={{ textAlign: "center", maxWidth: "700px", margin: "0 auto var(--space-lg)" }}>
          <h2 style={{ fontSize: "2.5rem", fontFamily: "var(--font-family-condensed)", marginBottom: "1rem" }}>Ba Lớp Nhân Vật Đỉnh Cao</h2>
          <p style={{ color: "var(--color-text-muted)", fontSize: "1.1rem" }}>
            Lựa chọn con đường chiến đấu phù hợp với phong cách của bạn để chinh phục mọi thử thách.
          </p>
        </div>

        {state === "loading" && (
          <div style={{ padding: "3rem", textAlign: "center", color: "var(--color-text-muted)" }}>
            Đang tải thông tin lớp nhân vật...
          </div>
        )}

        {state === "error" && (
          <div style={{ padding: "2rem", backgroundColor: "var(--color-bg-secondary)", borderRadius: "var(--border-radius)", textAlign: "center", border: "1px solid var(--color-danger)" }}>
            <p style={{ color: "var(--color-danger)", marginBottom: "1rem" }}>{errorMsg}</p>
            <button
              onClick={fetchClasses}
              style={{ backgroundColor: "var(--color-primary)", color: "#fff", padding: "0.5rem 1.5rem", borderRadius: "var(--border-radius)", border: "none", fontWeight: "600", cursor: "pointer" }}
            >
              Thử lại
            </button>
          </div>
        )}

        {state === "success" && (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "var(--space-md)" }}>
            {classes.map((cls) => {
              const className = cls.name || cls.className || "Class";
              const imgSrc = defaultImages[className] || "/images/warrior.svg";
              const desc = cls.description || defaultDescriptions[className] || "";
              return (
                <div key={cls.id || className} style={{ backgroundColor: "var(--color-bg-secondary)", borderRadius: "var(--border-radius)", overflow: "hidden", border: "1px solid var(--color-border)", display: "flex", flexDirection: "column" }}>
                  <div style={{ position: "relative", height: "220px" }}>
                    <Image src={imgSrc} alt={className} fill style={{ objectFit: "cover" }} />
                  </div>
                  <div style={{ padding: "var(--space-md)", flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                    <div>
                      <h3 style={{ fontSize: "1.5rem", fontFamily: "var(--font-family-condensed)", marginBottom: "0.5rem", color: "var(--color-accent)" }}>
                        {className}
                      </h3>
                      <p style={{ color: "var(--color-text-muted)", fontSize: "0.95rem", marginBottom: "1rem" }}>
                        {desc}
                      </p>
                    </div>
                    <div style={{ backgroundColor: "var(--color-bg-card)", padding: "0.75rem", borderRadius: "var(--border-radius)", fontSize: "0.9rem", color: "var(--color-text-main)" }}>
                      <div style={{ fontWeight: "600", marginBottom: "0.25rem", color: "var(--color-primary)" }}>Chỉ số khởi đầu (Cấp 1):</div>
                      <div>HP: {cls.baseHp ?? 100} | Công: {cls.baseAttack ?? 10} | Thủ: {cls.baseDefense ?? 5}</div>
                      <div style={{ color: "var(--color-text-muted)", fontSize: "0.85rem", marginTop: "0.25rem" }}>
                        Tăng mỗi cấp: +{cls.hpPerLevel ?? 10} HP, +{cls.attackPerLevel ?? 2} Công, +{cls.defensePerLevel ?? 1} Thủ
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
