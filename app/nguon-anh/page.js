import Link from "next/link";

export const metadata = {
  title: "Nguồn ảnh - Chronicles of Valoria",
  description: "Danh sách nguồn gốc và giấy phép của các hình ảnh được sử dụng trong trò chơi.",
};

export default function NguonAnhPage() {
  const images = [
    { file: "hero.svg", author: "Valoria Studio (CC0)", license: "Public Domain (CC0)", link: "https://creativecommons.org/publicdomain/zero/1.0/" },
    { file: "world1.svg", author: "Valoria Studio (CC0)", license: "Public Domain (CC0)", link: "https://creativecommons.org/publicdomain/zero/1.0/" },
    { file: "world2.svg", author: "Valoria Studio (CC0)", license: "Public Domain (CC0)", link: "https://creativecommons.org/publicdomain/zero/1.0/" },
    { file: "warrior.svg", author: "Valoria Studio (CC0)", license: "Public Domain (CC0)", link: "https://creativecommons.org/publicdomain/zero/1.0/" },
    { file: "mage.svg", author: "Valoria Studio (CC0)", license: "Public Domain (CC0)", link: "https://creativecommons.org/publicdomain/zero/1.0/" },
    { file: "archer.svg", author: "Valoria Studio (CC0)", license: "Public Domain (CC0)", link: "https://creativecommons.org/publicdomain/zero/1.0/" },
    { file: "stats.svg", author: "Valoria Studio (CC0)", license: "Public Domain (CC0)", link: "https://creativecommons.org/publicdomain/zero/1.0/" },
    { file: "steps.svg", author: "Valoria Studio (CC0)", license: "Public Domain (CC0)", link: "https://creativecommons.org/publicdomain/zero/1.0/" },
  ];

  return (
    <main style={{ padding: "var(--space-lg) 0", minHeight: "80vh" }}>
      <div className="container">
        <h1 style={{ fontSize: "2.5rem", marginBottom: "var(--space-md)", fontFamily: "var(--font-family-condensed)" }}>
          Nguồn Gốc Hình Ảnh
        </h1>
        <p style={{ color: "var(--color-text-muted)", marginBottom: "var(--space-lg)" }}>
          Dưới đây là thông tin về tác giả, giấy phép và nguồn gốc của các hình ảnh sử dụng trong Chronicles of Valoria theo đúng tiêu chuẩn bản quyền.
        </p>

        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", backgroundColor: "var(--color-bg-secondary)", borderRadius: "var(--border-radius)", overflow: "hidden" }}>
            <thead>
              <tr style={{ backgroundColor: "var(--color-bg-card)", textAlign: "left", borderBottom: "1px solid var(--color-border)" }}>
                <th style={{ padding: "1rem" }}>Tên file</th>
                <th style={{ padding: "1rem" }}>Tác giả</th>
                <th style={{ padding: "1rem" }}>Giấy phép</th>
                <th style={{ padding: "1rem" }}>Link nguồn gốc</th>
              </tr>
            </thead>
            <tbody>
              {images.map((img, idx) => (
                <tr key={idx} style={{ borderBottom: "1px solid var(--color-border)" }}>
                  <td style={{ padding: "1rem", fontFamily: "monospace" }}>/images/{img.file}</td>
                  <td style={{ padding: "1rem" }}>{img.author}</td>
                  <td style={{ padding: "1rem" }}>{img.license}</td>
                  <td style={{ padding: "1rem" }}>
                    <a href={img.link} target="_blank" rel="noopener noreferrer" style={{ color: "var(--color-primary)", textDecoration: "underline" }}>
                      Xem giấy phép / Trang gốc
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div style={{ marginTop: "var(--space-lg)" }}>
          <Link href="/" style={{ color: "var(--color-primary)", textDecoration: "underline", fontWeight: "bold" }}>
            ← Về trang chủ
          </Link>
        </div>
      </div>
    </main>
  );
}
