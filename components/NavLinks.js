"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { getToken, getRole, logout } from "../lib/api";

const linkStyle = { color: "var(--color-text-main)", fontWeight: "500" };

export default function NavLinks() {
  const pathname = usePathname();
  const [token, setToken] = useState(null);
  const [role, setRole] = useState(null);

  useEffect(() => {
    setToken(getToken());
    setRole(getRole());
  }, [pathname]);

  function handleLogout() {
    logout();
    setToken(null);
    setRole(null);
    window.location.href = "/";
  }

  return (
    <nav style={{ display: "flex", gap: "1.5rem", alignItems: "center", flexWrap: "wrap" }}>
      <Link href="/#lop" style={linkStyle}>
        Ba lớp
      </Link>
      <Link href="/nap-tien" style={linkStyle}>
        Nạp tiền
      </Link>
      <Link href="/tai-khoan" style={linkStyle}>
        Tài khoản
      </Link>
      {role === "Admin" && (
        <Link href="/quan-tri" style={linkStyle}>
          Quản trị
        </Link>
      )}
      {token ? (
        <button
          onClick={handleLogout}
          style={{
            backgroundColor: "transparent",
            border: "1px solid var(--color-border)",
            color: "var(--color-text-main)",
            padding: "0.5rem 1rem",
            borderRadius: "var(--border-radius)",
            fontWeight: "600",
            cursor: "pointer",
          }}
        >
          Đăng xuất
        </button>
      ) : (
        <Link
          href="/dang-nhap"
          style={{
            backgroundColor: "var(--color-primary)",
            color: "#fff",
            padding: "0.5rem 1rem",
            borderRadius: "var(--border-radius)",
            fontWeight: "600",
          }}
        >
          Đăng nhập
        </Link>
      )}
    </nav>
  );
}
