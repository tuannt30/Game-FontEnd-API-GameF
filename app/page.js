import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <main>
      {/* 1. Hero Section */}
      <section style={{ position: "relative", minHeight: "80vh", display: "flex", alignItems: "center", padding: "var(--space-xl) 0", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, zIndex: -1 }}>
          <Image
            src="/images/hero.svg"
            alt="Bối cảnh Chronicles of Valoria"
            fill
            priority
            style={{ objectFit: "cover", opacity: 0.4 }}
          />
        </div>
        <div className="container" style={{ position: "relative", zIndex: 1, maxWidth: "800px" }}>
          <span style={{ color: "var(--color-accent)", fontWeight: "600", textTransform: "uppercase", letterSpacing: "2px", display: "block", marginBottom: "1rem" }}>
            Game Nhập Vai RPG Trực Tuyến
          </span>
          <h1 style={{ fontSize: "clamp(2.5rem, 5vw, 4.5rem)", fontFamily: "var(--font-family-condensed)", lineHeight: "1.1", marginBottom: "1.5rem" }}>
            Chronicles of Valoria
          </h1>
          <p style={{ fontSize: "1.25rem", color: "var(--color-text-muted)", marginBottom: "2rem" }}>
            Bước chân vào lục địa huyền bí, rèn giũa sức mạnh tối thượng và viết nên câu chuyện huyền thoại của riêng bạn.
          </p>
          <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
            <Link
              href="/dang-ky"
              style={{ backgroundColor: "var(--color-primary)", color: "#fff", padding: "0.875rem 2rem", borderRadius: "var(--border-radius)", fontWeight: "600", fontSize: "1.1rem" }}
            >
              Tạo tài khoản
            </Link>
            <Link
              href="/#lop"
              style={{ backgroundColor: "transparent", border: "2px solid var(--color-border)", color: "var(--color-text-main)", padding: "0.875rem 2rem", borderRadius: "var(--border-radius)", fontWeight: "600", fontSize: "1.1rem" }}
            >
              Xem ba lớp
            </Link>
          </div>
        </div>
      </section>

      {/* 2. Thế giới game */}
      <section style={{ padding: "var(--space-xl) 0", backgroundColor: "var(--color-bg-secondary)" }}>
        <div className="container">
          <div style={{ textAlign: "center", maxWidth: "700px", margin: "0 auto var(--space-lg)" }}>
            <h2 style={{ fontSize: "2.5rem", fontFamily: "var(--font-family-condensed)", marginBottom: "1rem" }}>Thế Giới Sử Thi Valoria</h2>
            <p style={{ color: "var(--color-text-muted)", fontSize: "1.1rem" }}>
              Đế chế Valoria đứng trước bờ vực diệt vong khi các thế lực hắc ám trỗi dậy từ vực thẳm. Chỉ những anh hùng dũng cảm nhất mới có thể khôi phục lại ánh sáng cho vương quốc.
            </p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "var(--space-md)" }}>
            <div style={{ position: "relative", height: "300px", borderRadius: "var(--border-radius)", overflow: "hidden", backgroundColor: "var(--color-bg-card)" }}>
              <Image src="/images/world1.svg" alt="Vương quốc Valoria" fill style={{ objectFit: "cover" }} />
              <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "1.5rem", background: "linear-gradient(transparent, rgba(15,23,42,0.9))" }}>
                <h3 style={{ fontSize: "1.25rem", marginBottom: "0.5rem" }}>Thành Nguyên Ánh Sáng</h3>
                <p style={{ fontSize: "0.9rem", color: "var(--color-text-muted)" }}>Nơi hội tụ của các chiến binh từ muôn phương trước mỗi cuộc viễn chinh.</p>
              </div>
            </div>
            <div style={{ position: "relative", height: "300px", borderRadius: "var(--border-radius)", overflow: "hidden", backgroundColor: "var(--color-bg-card)" }}>
              <Image src="/images/world2.svg" alt="Vùng đất hoang tàn" fill style={{ objectFit: "cover" }} />
              <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "1.5rem", background: "linear-gradient(transparent, rgba(15,23,42,0.9))" }}>
                <h3 style={{ fontSize: "1.25rem", marginBottom: "0.5rem" }}>Vực Thẳm Vô Tận</h3>
                <p style={{ fontSize: "0.9rem", color: "var(--color-text-muted)" }}>Chiến trường khốc liệt chứa đựng những kho báu cổ xưa và thử thách chí mạng.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Ba lớp nhân vật */}
      <section id="lop" style={{ padding: "var(--space-xl) 0" }}>
        <div className="container">
          <div style={{ textAlign: "center", maxWidth: "700px", margin: "0 auto var(--space-lg)" }}>
            <h2 style={{ fontSize: "2.5rem", fontFamily: "var(--font-family-condensed)", marginBottom: "1rem" }}>Ba Lớp Nhân Vật Đỉnh Cao</h2>
            <p style={{ color: "var(--color-text-muted)", fontSize: "1.1rem" }}>
              Lựa chọn con đường chiến đấu phù hợp với phong cách của bạn để chinh phục mọi thử thách.
            </p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "var(--space-md)" }}>
            {/* Warrior */}
            <div style={{ backgroundColor: "var(--color-bg-secondary)", borderRadius: "var(--border-radius)", overflow: "hidden", border: "1px solid var(--color-border)" }}>
              <div style={{ position: "relative", height: "220px" }}>
                <Image src="/images/warrior.svg" alt="Warrior Class" fill style={{ objectFit: "cover" }} />
              </div>
              <div style={{ padding: "var(--space-md)" }}>
                <h3 style={{ fontSize: "1.5rem", fontFamily: "var(--font-family-condensed)", marginBottom: "0.5rem", color: "var(--color-accent)" }}>Warrior (Chiến Binh)</h3>
                <p style={{ color: "var(--color-text-muted)", fontSize: "0.95rem" }}>
                  Sở hữu sức mạnh thể chất vượt trội và khả năng phòng thủ kiên cố, luôn tiên phong gánh chịu sát thương ở tuyến đầu.
                </p>
              </div>
            </div>
            {/* Mage */}
            <div style={{ backgroundColor: "var(--color-bg-secondary)", borderRadius: "var(--border-radius)", overflow: "hidden", border: "1px solid var(--color-border)" }}>
              <div style={{ position: "relative", height: "220px" }}>
                <Image src="/images/mage.svg" alt="Mage Class" fill style={{ objectFit: "cover" }} />
              </div>
              <div style={{ padding: "var(--space-md)" }}>
                <h3 style={{ fontSize: "1.5rem", fontFamily: "var(--font-family-condensed)", marginBottom: "0.5rem", color: "var(--color-primary)" }}>Mage (Pháp Sư)</h3>
                <p style={{ color: "var(--color-text-muted)", fontSize: "0.95rem" }}>
                  Bậc thầy thao túng các nguyên tố tự nhiên, gây sát thương diện rộng khủng khiếp từ khoảng cách an toàn.
                </p>
              </div>
            </div>
            {/* Archer */}
            <div style={{ backgroundColor: "var(--color-bg-secondary)", borderRadius: "var(--border-radius)", overflow: "hidden", border: "1px solid var(--color-border)" }}>
              <div style={{ position: "relative", height: "220px" }}>
                <Image src="/images/archer.svg" alt="Archer Class" fill style={{ objectFit: "cover" }} />
              </div>
              <div style={{ padding: "var(--space-md)" }}>
                <h3 style={{ fontSize: "1.5rem", fontFamily: "var(--font-family-condensed)", marginBottom: "0.5rem", color: "var(--color-success)" }}>Archer (Cung Thủ)</h3>
                <p style={{ color: "var(--color-text-muted)", fontSize: "0.95rem" }}>
                  Tốc độ nhanh như chớp cùng khả năng bách phát bách trúng, chuyên kết liễu mục tiêu đơn lẻ với sát thương chí mạng.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Chỉ số nhân vật */}
      <section style={{ padding: "var(--space-xl) 0", backgroundColor: "var(--color-bg-secondary)" }}>
        <div className="container" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "var(--space-lg)", alignItems: "center" }}>
          <div>
            <h2 style={{ fontSize: "2.5rem", fontFamily: "var(--font-family-condensed)", marginBottom: "1rem" }}>Hệ Thống Chỉ Số & Phát Triển</h2>
            <p style={{ color: "var(--color-text-muted)", marginBottom: "1.5rem" }}>
              Mỗi nhân vật khởi đầu ở Cấp 1 với HP cơ bản là 100. Tên nhân vật linh hoạt từ 2-50 ký tự, và mật khẩu tài khoản bảo mật từ 6 ký tự trở lên.
            </p>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.75rem", color: "var(--color-text-main)" }}>
              <li>✓ Cấp độ nhân vật: Từ 1 đến 100</li>
              <li>✓ HP khởi đầu: 100 điểm sinh lực</li>
              <li>✓ Tên nhân vật: 2 - 50 ký tự độc đáo</li>
              <li>✓ Mật khẩu: Tối thiểu 6 ký tự an toàn</li>
            </ul>
          </div>
          <div style={{ position: "relative", height: "320px", borderRadius: "var(--border-radius)", overflow: "hidden", backgroundColor: "var(--color-bg-card)" }}>
            <Image src="/images/stats.svg" alt="Chỉ số nhân vật" fill style={{ objectFit: "cover" }} />
          </div>
        </div>
      </section>

      {/* 5. Ba bước vào game */}
      <section style={{ padding: "var(--space-xl) 0" }}>
        <div className="container" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "var(--space-lg)", alignItems: "center" }}>
          <div style={{ position: "relative", height: "320px", borderRadius: "var(--border-radius)", overflow: "hidden", backgroundColor: "var(--color-bg-secondary)" }}>
            <Image src="/images/steps.svg" alt="Ba bước vào game" fill style={{ objectFit: "cover" }} />
          </div>
          <div>
            <h2 style={{ fontSize: "2.5rem", fontFamily: "var(--font-family-condensed)", marginBottom: "1rem" }}>Ba Bước Đơn Giản Vào Game</h2>
            <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem", marginBottom: "2rem" }}>
              <div style={{ display: "flex", gap: "1rem", alignItems: "flex-start" }}>
                <span style={{ backgroundColor: "var(--color-primary)", color: "#fff", width: "32px", height: "32px", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "700", flexShrink: 0 }}>1</span>
                <div>
                  <h3 style={{ fontSize: "1.1rem", marginBottom: "0.25rem" }}>Đăng ký tài khoản</h3>
                  <p style={{ color: "var(--color-text-muted)", fontSize: "0.95rem" }}>Tạo tên đăng nhập và mật khẩu an toàn trong vài giây.</p>
                </div>
              </div>
              <div style={{ display: "flex", gap: "1rem", alignItems: "flex-start" }}>
                <span style={{ backgroundColor: "var(--color-primary)", color: "#fff", width: "32px", height: "32px", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "700", flexShrink: 0 }}>2</span>
                <div>
                  <h3 style={{ fontSize: "1.1rem", marginBottom: "0.25rem" }}>Đăng nhập hệ thống</h3>
                  <p style={{ color: "var(--color-text-muted)", fontSize: "0.95rem" }}>Xác thực tài khoản để truy cập kho quản lý nhân vật.</p>
                </div>
              </div>
              <div style={{ display: "flex", gap: "1rem", alignItems: "flex-start" }}>
                <span style={{ backgroundColor: "var(--color-primary)", color: "#fff", width: "32px", height: "32px", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "700", flexShrink: 0 }}>3</span>
                <div>
                  <h3 style={{ fontSize: "1.1rem", marginBottom: "0.25rem" }}>Tạo nhân vật & Chiến đấu</h3>
                  <p style={{ color: "var(--color-text-muted)", fontSize: "0.95rem" }}>Chọn lớp nhân vật yêu thích và bắt đầu hành trình chinh phục.</p>
                </div>
              </div>
            </div>
            <Link
              href="/dang-ky"
              style={{ backgroundColor: "var(--color-accent)", color: "#0f172a", padding: "0.875rem 2rem", borderRadius: "var(--border-radius)", fontWeight: "700", fontSize: "1.1rem", display: "inline-block" }}
            >
              Tạo tài khoản ngay
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
