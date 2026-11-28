import { Barlow, Barlow_Condensed } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const barlow = Barlow({
  subsets: ["vietnamese"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-barlow",
  display: "swap",
});

const barlowCondensed = Barlow_Condensed({
  subsets: ["vietnamese"],
  weight: ["500", "600", "700"],
  variable: "--font-barlow-condensed",
  display: "swap",
});

export const metadata = {
  title: "Chronicles of Valoria - Game Nhập Vai RPG Trực Tuyến",
  description: "Khám phá thế giới sử thi Chronicles of Valoria, lựa chọn lớp nhân vật và chiến đấu vinh quang.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="vi" className={`${barlow.variable} ${barlowCondensed.variable}`}>
      <body suppressHydrationWarning>
        <header style={{ backgroundColor: "var(--color-bg-secondary)", borderBottom: "1px solid var(--color-border)", padding: "1rem 0", position: "sticky", top: 0, zIndex: 100 }}>
          <div className="container" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem" }}>
            <Link href="/" style={{ fontSize: "1.5rem", fontWeight: "700", fontFamily: "var(--font-family-condensed)", color: "var(--color-accent)" }}>
              Chronicles of Valoria
            </Link>
            <nav style={{ display: "flex", gap: "1.5rem", alignItems: "center", flexWrap: "wrap" }}>
              <Link href="/#lop" style={{ color: "var(--color-text-main)", fontWeight: "500" }}>
                Ba lớp
              </Link>
              <Link href="/dang-nhap" style={{ color: "var(--color-text-main)", fontWeight: "500" }}>
                Đăng nhập
              </Link>
              <Link href="/dang-ky" style={{ color: "var(--color-text-main)", fontWeight: "500" }}>
                Đăng ký
              </Link>
              <Link href="/tai-khoan" style={{ backgroundColor: "var(--color-primary)", color: "#fff", padding: "0.5rem 1rem", borderRadius: "var(--border-radius)", fontWeight: "600" }}>
                Tài khoản
              </Link>
            </nav>
          </div>
        </header>

        {children}

        <footer style={{ backgroundColor: "var(--color-bg-secondary)", borderTop: "1px solid var(--color-border)", padding: "2rem 0", marginTop: "var(--space-xl)", color: "var(--color-text-muted)" }}>
          <div className="container" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem" }}>
            <div>
              <p style={{ fontWeight: "600", color: "var(--color-text-main)", marginBottom: "0.25rem" }}>Chronicles of Valoria</p>
              <p style={{ fontSize: "0.9rem" }}>© 2026 Valoria Studio. Tất cả quyền được bảo lưu.</p>
            </div>
            <div style={{ display: "flex", gap: "1.5rem", fontSize: "0.95rem" }}>
              <Link href="/dang-nhap">Đăng nhập</Link>
              <Link href="/dang-ky">Đăng ký</Link>
              <Link href="/tai-khoan">Tài khoản</Link>
              <Link href="/nguon-anh">Nguồn ảnh</Link>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
