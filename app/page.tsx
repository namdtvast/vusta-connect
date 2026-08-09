"use client";

import { useMemo, useState } from "react";

const components = [
  { id: "01", title: "Hồ sơ chuyên gia & tổ chức KH&CN", short: "Hồ sơ năng lực đã xác thực", phase: "connect", icon: "◎", stats: "2.846 hồ sơ", note: "184 chờ xác thực" },
  { id: "02", title: "Tri thức & dữ liệu khoa học", short: "Knowledge Graph", phase: "connect", icon: "⌘", stats: "18.420 tài nguyên", note: "1.206 liên kết mới" },
  { id: "03", title: "Công nghệ & kết nối cung – cầu", short: "Phía cung · chuyển giao", phase: "match", icon: "↗", stats: "436 công nghệ", note: "62 sẵn sàng chuyển giao" },
  { id: "04", title: "Ngân hàng bài toán & thử thách", short: "Phía cầu · chuẩn hóa", phase: "match", icon: "◇", stats: "128 bài toán", note: "31 cần chuyên gia" },
  { id: "05", title: "AI tìm kiếm & ghép nối", short: "Có giải trình", phase: "match", icon: "✦", stats: "74 gợi ý mới", note: "Con người phê duyệt" },
  { id: "06", title: "Quản lý dự án & hợp tác", short: "Hợp đồng · dự án", phase: "mobilize", icon: "✓", stats: "52 dự án", note: "17 đang triển khai" },
  { id: "07", title: "Thiết bị, phòng LAB & dịch vụ KH&CN", short: "Nguồn lực dùng chung", phase: "mobilize", icon: "⌂", stats: "319 nguồn lực", note: "86 có lịch trống" },
  { id: "08", title: "Tài trợ & huy động nguồn lực", short: "Vốn · tài trợ", phase: "mobilize", icon: "₫", stats: "24 chương trình", note: "8 đang tiếp nhận" },
  { id: "09", title: "Truyền thông, cộng đồng & sự kiện", short: "Lan tỏa", phase: "impact", icon: "◌", stats: "15 sự kiện", note: "4 trong tháng này" },
  { id: "10", title: "Quản trị mạng lưới hội thành viên", short: "Quản trị đa cấp", phase: "impact", icon: "⌘", stats: "63 đầu mối", note: "Toàn quốc" },
  { id: "11", title: "Trung tâm điều hành & đo lường tác động", short: "KPI · tác động", phase: "impact", icon: "▥", stats: "12 chỉ số", note: "Cập nhật hôm nay" },
];

const phases = [
  { id: "all", label: "Tất cả" },
  { id: "connect", label: "Connect" },
  { id: "match", label: "Match" },
  { id: "mobilize", label: "Mobilize" },
  { id: "impact", label: "Impact" },
];

export default function Home() {
  const [phase, setPhase] = useState("all");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<(typeof components)[number] | null>(null);
  const filtered = useMemo(() => components.filter((item) =>
    (phase === "all" || item.phase === phase) &&
    `${item.title} ${item.short}`.toLowerCase().includes(query.toLowerCase())
  ), [phase, query]);

  return (
    <main className="app-shell">
      <aside className="sidebar">
        <a className="brand" href="#top" aria-label="VUSTA Connect - Trang chủ">
          <span className="brand-mark">V</span><span><b>VUSTA</b><small>CONNECT</small></span>
        </a>
        <nav aria-label="Điều hướng chính">
          <a className="nav-link active" href="#overview"><span>⌂</span>Tổng quan</a>
          <a className="nav-link" href="#components"><span>▦</span>11 cấu phần</a>
          <a className="nav-link" href="#workflow"><span>⇄</span>Luồng nghiệp vụ</a>
          <a className="nav-link" href="#ecosystem"><span>◎</span>Hệ sinh thái</a>
        </nav>
        <div className="side-note">
          <span>Triết lý hoạt động</span>
          <strong>Connect → Match<br/>→ Mobilize → Impact</strong>
        </div>
        <div className="profile"><span className="avatar">NA</span><span><b>Nguyễn An</b><small>Điều phối viên</small></span><button aria-label="Mở tài khoản">•••</button></div>
      </aside>

      <section className="workspace" id="top">
        <header className="topbar">
          <div><b>Không gian điều hành</b><span>Hạ tầng số dùng chung do VUSTA chủ trì</span></div>
          <label className="search"><span>⌕</span><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Tìm chuyên gia, công nghệ, bài toán..." aria-label="Tìm kiếm toàn nền tảng"/><kbd>⌘ K</kbd></label>
          <button className="icon-button" aria-label="Thông báo">♢<i>3</i></button>
          <button className="primary">+ Tạo yêu cầu mới</button>
        </header>

        <div className="content">
          <section className="welcome" id="overview">
            <div><span className="eyebrow">VUSTA CONNECT PLATFORM</span><h1>Kết nối trí tuệ.<br/><em>Kiến tạo giá trị.</em></h1><p>Một điểm vào thống nhất để tìm đúng chuyên gia, ghép đúng công nghệ và huy động đúng nguồn lực cho các bài toán thực tiễn.</p><div className="hero-actions"><button className="primary">Khám phá cơ hội</button><button className="secondary">Đăng bài toán</button></div></div>
            <div className="pulse-card" aria-label="Tổng quan mạng lưới">
              <div className="pulse-head"><span>Nhịp mạng lưới</span><b>Đang hoạt động <i></i></b></div>
              <div className="network-visual"><span className="node n1">Chuyên gia</span><span className="node n2">Bài toán</span><span className="node n3">Công nghệ</span><span className="node n4">Nguồn lực</span><span className="hub">VUSTA<br/><b>CONNECT</b></span></div>
              <div className="metrics"><div><strong>2.846</strong><span>Chuyên gia</span></div><div><strong>128</strong><span>Bài toán</span></div><div><strong>52</strong><span>Dự án</span></div></div>
            </div>
          </section>

          <section className="journey" id="workflow" aria-labelledby="journey-title">
            <div className="section-heading"><div><span className="eyebrow">CHUỖI TẠO GIÁ TRỊ</span><h2 id="journey-title">Từ nhu cầu đến tác động đo được</h2></div><a href="#components">Xem luồng chi tiết →</a></div>
            <div className="steps">
              {[["01","CONNECT","Kết nối năng lực"],["02","MATCH","Ghép nối phù hợp"],["03","MOBILIZE","Huy động nguồn lực"],["04","IMPACT","Tạo tác động"]].map((s,i)=><div className="step" key={s[0]}><span>{s[0]}</span><div><b>{s[1]}</b><small>{s[2]}</small></div>{i<3 && <i>→</i>}</div>)}
            </div>
          </section>

          <section id="components">
            <div className="section-heading component-heading"><div><span className="eyebrow">KIẾN TRÚC CHỨC NĂNG</span><h2>11 cấu phần cốt lõi</h2></div><div className="filters" role="group" aria-label="Lọc theo chuỗi giá trị">{phases.map(p=><button key={p.id} className={phase===p.id?"selected":""} onClick={()=>setPhase(p.id)}>{p.label}</button>)}</div></div>
            <div className="component-grid">
              {filtered.map(item => <button className={`module ${item.phase}`} key={item.id} onClick={()=>setSelected(item)}>
                <span className="module-number">{item.id}</span><span className="module-icon">{item.icon}</span><span className="module-text"><b>{item.title}</b><small>{item.short}</small></span><span className="module-stat"><b>{item.stats}</b><small>{item.note}</small></span><span className="arrow">↗</span>
              </button>)}
            </div>
            {filtered.length === 0 && <div className="empty">Không tìm thấy cấu phần phù hợp.</div>}
          </section>

          <section className="bottom-grid" id="ecosystem">
            <div className="activity card"><div className="section-heading"><div><span className="eyebrow">ĐANG DIỄN RA</span><h2>Cơ hội nổi bật</h2></div><button className="text-button">Xem tất cả</button></div>
              <article><span className="tag">BÀI TOÁN</span><div><b>Giải pháp giám sát chất lượng nước theo thời gian thực</b><small>Doanh nghiệp môi trường · Hạn phản hồi 18/08</small></div><strong>12 đề xuất</strong></article>
              <article><span className="tag green">TÀI TRỢ</span><div><b>Chương trình hỗ trợ đổi mới sáng tạo xanh 2026</b><small>Quỹ phát triển KH&CN · Đang tiếp nhận</small></div><strong>8 ngày</strong></article>
              <article><span className="tag blue">CÔNG NGHỆ</span><div><b>Vật liệu hấp phụ xử lý kim loại nặng thế hệ mới</b><small>Viện Hóa học · Sẵn sàng chuyển giao</small></div><strong>92% phù hợp</strong></article>
            </div>
            <div className="data-card card"><span className="eyebrow">LỚP DỮ LIỆU & LIÊN THÔNG</span><h2>Một lần khai báo,<br/>liên thông toàn hệ thống</h2><p>Knowledge Graph kết nối hồ sơ, bài toán, công nghệ, dự án và tác động bằng định danh chuẩn.</p><div className="chips"><span>ORCID</span><span>DOI</span><span>ROR / ISNI</span><span>API Gateway</span><span>Metadata</span><span>Consent</span></div><div className="trust"><b>✓</b><span><strong>Dữ liệu tại nguồn</strong><small>Phân quyền, xác thực và truy vết</small></span></div></div>
          </section>
          <footer><span>VUSTA CONNECT · Phiên bản mô phỏng 08/2026</span><span>AI đề xuất — con người thẩm định và chịu trách nhiệm</span></footer>
        </div>
      </section>

      {selected && <div className="modal-backdrop" role="presentation" onMouseDown={()=>setSelected(null)}><section className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title" onMouseDown={e=>e.stopPropagation()}><button className="modal-close" onClick={()=>setSelected(null)} aria-label="Đóng">×</button><span className={`detail-icon ${selected.phase}`}>{selected.id}</span><span className="eyebrow">CẤU PHẦN {selected.id}</span><h2 id="modal-title">{selected.title}</h2><p>{selected.short} — được kết nối xuyên suốt với lớp dữ liệu dùng chung, cơ chế phân quyền và nhật ký kiểm toán.</p><div className="detail-stats"><div><strong>{selected.stats}</strong><small>Quy mô hiện tại</small></div><div><strong>{selected.note}</strong><small>Trạng thái</small></div></div><button className="primary wide">Mở không gian làm việc →</button></section></div>}
    </main>
  );
}
