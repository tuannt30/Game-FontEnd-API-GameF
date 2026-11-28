"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { callApi, getToken, getUsername, logout } from "../../lib/api";

export default function TaiKhoanPage() {
  const router = useRouter();
  const [username, setUsername] = useState("Chiến binh");
  const [characters, setCharacters] = useState([]);
  const [statusState, setStatusState] = useState("loading"); // "loading" | "error" | "empty" | "success"
  const [errorMessage, setErrorMessage] = useState("");

  // Create character form state
  const [charName, setCharName] = useState("");
  const [charClass, setCharClass] = useState("Warrior");
  const [creating, setCreating] = useState(false);
  const [createError, setCreateError] = useState("");

  async function fetchCharacters() {
    setStatusState("loading");
    setErrorMessage("");
    try {
      const data = await callApi("/api/characters", "GET");
      const list = Array.isArray(data) ? data : data?.characters || [];
      setCharacters(list);
      if (list.length === 0) {
        setStatusState("empty");
      } else {
        setStatusState("success");
      }
    } catch (err) {
      if (err.status === 401) {
        logout();
        router.replace("/dang-nhap");
        return;
      }
      setStatusState("error");
      setErrorMessage(err.message || "Không thể tải danh sách nhân vật.");
    }
  }

  useEffect(() => {
    const token = getToken();
    if (!token) {
      router.replace("/dang-nhap");
      return;
    }
    const currentUsername = getUsername();
    if (currentUsername) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setUsername(currentUsername);
    }
    fetchCharacters();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function handleCreateCharacter(e) {
    e.preventDefault();
    setCreating(true);
    setCreateError("");

    try {
      const newChar = await callApi("/api/characters", "POST", {
        name: charName.trim(),
        class: charClass,
      });

      // Append new character to state without re-fetching
      const createdObj = newChar || { id: Date.now(), name: charName.trim(), class: charClass, level: 1, hp: 100 };
      setCharacters((prev) => [...prev, createdObj]);
      setStatusState("success");
      setCharName("");
      setCharClass("Warrior");
    } catch (err) {
      if (err.status === 401) {
        logout();
        router.replace("/dang-nhap");
        return;
      }
      setCreateError(err.message || "Tạo nhân vật thất bại.");
    } finally {
      setCreating(false);
    }
  }

  async function handleDeleteCharacter(id, name) {
    const confirmed = window.confirm(`Xóa nhân vật ${name} ? Không khôi phục được.`);
    if (!confirmed) return;

    try {
      await callApi(`/api/characters/${id}`, "DELETE");
      setCharacters((prev) => {
        const updated = prev.filter((c) => (c.id !== undefined ? c.id !== id : c.characterId !== id));
        if (updated.length === 0) {
          setStatusState("empty");
        }
        return updated;
      });
    } catch (err) {
      if (err.status === 401) {
        logout();
        router.replace("/dang-nhap");
        return;
      }
      alert(`Xóa thất bại: ${err.message}`);
    }
  }

  function handleLogoutClick() {
    logout();
    router.push("/");
  }

  return (
    <main style={{ padding: "var(--space-xl) 0", minHeight: "80vh" }}>
      <div className="container">
        {/* User Info Header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "var(--space-lg)", flexWrap: "wrap", gap: "1rem", backgroundColor: "var(--color-bg-secondary)", padding: "var(--space-md)", borderRadius: "var(--border-radius)", border: "1px solid var(--color-border)" }}>
          <div>
            <span style={{ color: "var(--color-text-muted)", fontSize: "0.9rem", display: "block" }}>Tài khoản hiện tại</span>
            <h1 style={{ fontSize: "2rem", fontFamily: "var(--font-family-condensed)", color: "var(--color-accent)" }}>
              {username}
            </h1>
          </div>
          <button
            onClick={handleLogoutClick}
            style={{ backgroundColor: "var(--color-danger)", color: "#fff", padding: "0.5rem 1.25rem", borderRadius: "var(--border-radius)", fontWeight: "600", border: "none", cursor: "pointer" }}
          >
            Đăng Xuất
          </button>
        </div>

        {/* Form tạo nhân vật */}
        <div style={{ backgroundColor: "var(--color-bg-secondary)", padding: "var(--space-md)", borderRadius: "var(--border-radius)", border: "1px solid var(--color-border)", marginBottom: "var(--space-lg)" }}>
          <h2 style={{ fontSize: "1.5rem", fontFamily: "var(--font-family-condensed)", marginBottom: "1rem", color: "var(--color-primary)" }}>
            Tạo Nhân Vật Mới
          </h2>
          <form onSubmit={handleCreateCharacter} style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "1rem", alignItems: "flex-end" }}>
            <div>
              <label style={{ display: "block", marginBottom: "0.5rem", fontWeight: "500" }}>Tên nhân vật (2-50 ký tự)</label>
              <input
                type="text"
                required
                minLength={2}
                maxLength={50}
                value={charName}
                onChange={(e) => setCharName(e.target.value)}
                style={{ width: "100%", padding: "0.75rem", borderRadius: "var(--border-radius)", border: "1px solid var(--color-border)", backgroundColor: "var(--color-bg-primary)", color: "var(--color-text-main)" }}
                placeholder="Nhập tên nhân vật"
              />
            </div>
            <div>
              <label style={{ display: "block", marginBottom: "0.5rem", fontWeight: "500" }}>Lớp nhân vật</label>
              <select
                value={charClass}
                onChange={(e) => setCharClass(e.target.value)}
                style={{ width: "100%", padding: "0.75rem", borderRadius: "var(--border-radius)", border: "1px solid var(--color-border)", backgroundColor: "var(--color-bg-primary)", color: "var(--color-text-main)" }}
              >
                <option value="Warrior">Warrior (Chiến Binh)</option>
                <option value="Mage">Mage (Pháp Sư)</option>
                <option value="Archer">Archer (Cung Thủ)</option>
              </select>
            </div>
            <div>
              <button
                type="submit"
                disabled={creating}
                style={{ width: "100%", backgroundColor: "var(--color-primary)", color: "#fff", padding: "0.75rem", borderRadius: "var(--border-radius)", fontWeight: "600", border: "none", cursor: creating ? "not-allowed" : "pointer", opacity: creating ? 0.7 : 1 }}
              >
                {creating ? "Đang tạo..." : "Tạo Nhân Vật"}
              </button>
            </div>
          </form>
          {createError && (
            <div style={{ color: "var(--color-danger)", fontSize: "0.95rem", fontWeight: "500", marginTop: "0.75rem" }}>
              {createError}
            </div>
          )}
        </div>

        {/* Danh sách nhân vật (4 trạng thái) */}
        <div>
          <h2 style={{ fontSize: "1.75rem", fontFamily: "var(--font-family-condensed)", marginBottom: "1rem" }}>
            Danh Sách Nhân Vật Của Bạn
          </h2>

          {statusState === "loading" && (
            <div style={{ padding: "3rem", textAlign: "center", color: "var(--color-text-muted)" }}>
              Đang tải danh sách nhân vật...
            </div>
          )}

          {statusState === "error" && (
            <div style={{ padding: "2rem", backgroundColor: "var(--color-bg-secondary)", borderRadius: "var(--border-radius)", textAlign: "center", border: "1px solid var(--color-danger)" }}>
              <p style={{ color: "var(--color-danger)", marginBottom: "1rem" }}>{errorMessage}</p>
              <button
                onClick={fetchCharacters}
                style={{ backgroundColor: "var(--color-primary)", color: "#fff", padding: "0.5rem 1.5rem", borderRadius: "var(--border-radius)", border: "none", fontWeight: "600", cursor: "pointer" }}
              >
                Thử lại
              </button>
            </div>
          )}

          {statusState === "empty" && (
            <div style={{ padding: "3rem", backgroundColor: "var(--color-bg-secondary)", borderRadius: "var(--border-radius)", textAlign: "center", color: "var(--color-text-muted)", border: "1px solid var(--color-border)" }}>
              Chưa có nhân vật nào. Tạo nhân vật đầu tiên ở form phía trên.
            </div>
          )}

          {statusState === "success" && (
            <div style={{ overflowX: "auto" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", backgroundColor: "var(--color-bg-secondary)", borderRadius: "var(--border-radius)", overflow: "hidden", border: "1px solid var(--color-border)" }}>
                <thead>
                  <tr style={{ backgroundColor: "var(--color-bg-card)", textAlign: "left", borderBottom: "1px solid var(--color-border)" }}>
                    <th style={{ padding: "1rem" }}>Tên nhân vật</th>
                    <th style={{ padding: "1rem" }}>Lớp</th>
                    <th style={{ padding: "1rem", textAlign: "right" }}>Cấp</th>
                    <th style={{ padding: "1rem", textAlign: "right" }}>HP</th>
                    <th style={{ padding: "1rem", textAlign: "center" }}>Hành động</th>
                  </tr>
                </thead>
                <tbody>
                  {characters.map((c) => {
                    const charId = c.id !== undefined ? c.id : c.characterId;
                    return (
                      <tr key={charId} style={{ borderBottom: "1px solid var(--color-border)" }}>
                        <td style={{ padding: "1rem", fontWeight: "600" }}>{c.name}</td>
                        <td style={{ padding: "1rem" }}>{c.class}</td>
                        <td style={{ padding: "1rem", textAlign: "right", fontFamily: "monospace" }}>{c.level || 1}</td>
                        <td style={{ padding: "1rem", textAlign: "right", fontFamily: "monospace" }}>{c.hp !== undefined ? c.hp : 100}</td>
                        <td style={{ padding: "1rem", textAlign: "center" }}>
                          <button
                            aria-label={`Xóa ${c.name}`}
                            onClick={() => handleDeleteCharacter(charId, c.name)}
                            style={{ backgroundColor: "var(--color-danger)", color: "#fff", border: "none", padding: "0.4rem 0.8rem", borderRadius: "var(--border-radius)", fontWeight: "600", cursor: "pointer", fontSize: "0.9rem" }}
                          >
                            Xóa
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
