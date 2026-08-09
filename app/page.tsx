"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";

/* ============================================================
   Dữ liệu kiến trúc — bám theo Sơ đồ định vị kiến trúc chuẩn hóa
   Số liệu là dữ liệu mô phỏng phục vụ trình bày giao diện.
   ============================================================ */

type MaGiaiDoan = "connect" | "match" | "mobilize" | "impact";

const GIAI_DOAN: {
  ma: MaGiaiDoan;
  so: string;
  ten: string;
  viet: string;
  mo_ta: string;
  cau_phan: string[];
}[] = [
  {
    ma: "connect",
    so: "01",
    ten: "CONNECT",
    viet: "Kết nối",
    mo_ta: "Xác thực năng lực và chuẩn hóa tri thức để mọi bên tìm thấy nhau.",
    cau_phan: ["01", "02"],
  },
  {
    ma: "match",
    so: "02",
    ten: "MATCH",
    viet: "Ghép nối",
    mo_ta: "Đưa phía cung và phía cầu gặp nhau, có giải trình cho từng đề xuất.",
    cau_phan: ["03", "04", "05"],
  },
  {
    ma: "mobilize",
    so: "03",
    ten: "MOBILIZE",
    viet: "Huy động nguồn lực",
    mo_ta: "Chuyển thỏa thuận thành dự án có vốn, có thiết bị, có người chịu trách nhiệm.",
    cau_phan: ["06", "07", "08"],
  },
  {
    ma: "impact",
    so: "04",
    ten: "IMPACT",
    viet: "Tạo tác động",
    mo_ta: "Lan tỏa kết quả, quản trị mạng lưới và đo tác động bằng số liệu thật.",
    cau_phan: ["09", "10", "11"],
  },
];

type CauPhan = {
  ma: string;
  ten: string;
  nhan: string;
  giai_doan: MaGiaiDoan;
  chi_so: string;
  ghi_chu: string;
  viec: string[];
  lien_quan: string[];
};

const CAU_PHAN: CauPhan[] = [
  {
    ma: "01",
    ten: "Hồ sơ chuyên gia và tổ chức KH&CN",
    nhan: "Năng lực đã xác thực",
    giai_doan: "connect",
    chi_so: "2.846 hồ sơ",
    ghi_chu: "184 hồ sơ chờ xác thực",
    viec: [
      "Hồ sơ chuyên gia gắn định danh ORCID và ISNI",
      "Năng lực, lĩnh vực và kinh nghiệm theo danh mục chuẩn",
      "Xác thực do hội thành viên và tổ chức chủ quản thực hiện",
      "Hồ sơ tổ chức, nhóm nghiên cứu và mạng lưới chuyên gia",
    ],
    lien_quan: ["02", "05", "10"],
  },
  {
    ma: "02",
    ten: "Tri thức và dữ liệu khoa học",
    nhan: "Knowledge Graph",
    giai_doan: "connect",
    chi_so: "18.420 tài nguyên",
    ghi_chu: "1.206 liên kết mới trong 30 ngày",
    viec: [
      "Công bố khoa học, sáng chế và giải pháp hữu ích",
      "Bộ dữ liệu, báo cáo và tài nguyên nghiên cứu",
      "Knowledge Graph liên kết người, tổ chức, công nghệ và kết quả",
      "Gắn DOI cho tài nguyên phát sinh trong mạng lưới",
    ],
    lien_quan: ["01", "05", "03"],
  },
  {
    ma: "03",
    ten: "Công nghệ và kết nối cung – cầu",
    nhan: "Phía cung · chuyển giao",
    giai_doan: "match",
    chi_so: "436 công nghệ",
    ghi_chu: "62 sẵn sàng chuyển giao",
    viec: [
      "Đăng công nghệ, giải pháp và mức độ sẵn sàng",
      "Ghép nối cung – cầu theo lĩnh vực và địa bàn",
      "Tìm đối tác và nhà đầu tư cho từng công nghệ",
      "Quản lý cơ hội chuyển giao theo pipeline",
    ],
    lien_quan: ["04", "05", "06"],
  },
  {
    ma: "04",
    ten: "Ngân hàng bài toán và thử thách",
    nhan: "Phía cầu · chuẩn hóa",
    giai_doan: "match",
    chi_so: "128 bài toán",
    ghi_chu: "31 đang cần chuyên gia",
    viec: [
      "Doanh nghiệp và địa phương đăng bài toán theo mẫu chuẩn",
      "Nhiệm vụ KH&CN các cấp được đưa về cùng một khuôn dạng",
      "Tuyển chọn giải pháp và đơn vị thực hiện công khai",
      "Quản lý hồ sơ tham gia và kết quả tuyển chọn",
    ],
    lien_quan: ["03", "05", "08"],
  },
  {
    ma: "05",
    ten: "AI tìm kiếm và ghép nối",
    nhan: "Ghép nối · có giải trình",
    giai_doan: "match",
    chi_so: "74 gợi ý mới",
    ghi_chu: "Mọi gợi ý đều chờ người phê duyệt",
    viec: [
      "Phân tích ngữ nghĩa bài toán và hồ sơ năng lực",
      "Gợi ý chuyên gia, công nghệ và đối tác kèm lý do",
      "Phân tích xu hướng và dự báo nhu cầu theo lĩnh vực",
      "Ghi vết đề xuất để phục vụ thẩm định và kiểm toán",
    ],
    lien_quan: ["01", "03", "04"],
  },
  {
    ma: "06",
    ten: "Quản lý dự án và hợp tác",
    nhan: "Hợp đồng · dự án",
    giai_doan: "mobilize",
    chi_so: "52 dự án",
    ghi_chu: "17 đang triển khai",
    viec: [
      "Đề xuất, thẩm định và phê duyệt nhiệm vụ",
      "Kế hoạch, phân công và theo dõi tiến độ",
      "Hợp đồng, mốc thanh toán và quản lý rủi ro",
      "Nghiệm thu, bàn giao và đánh giá kết quả",
    ],
    lien_quan: ["07", "08", "11"],
  },
  {
    ma: "07",
    ten: "Thiết bị, phòng LAB và dịch vụ KH&CN",
    nhan: "Nguồn lực dùng chung",
    giai_doan: "mobilize",
    chi_so: "319 nguồn lực",
    ghi_chu: "86 nguồn lực còn lịch trống",
    viec: [
      "Phòng thí nghiệm, thiết bị và hạ tầng nghiên cứu",
      "Dịch vụ phân tích, thử nghiệm và hiệu chuẩn",
      "Đặt lịch sử dụng và theo dõi lịch sử khai thác",
      "Chuyên gia và tổ chức hỗ trợ đi kèm nguồn lực",
    ],
    lien_quan: ["06", "01", "11"],
  },
  {
    ma: "08",
    ten: "Tài trợ và huy động nguồn lực",
    nhan: "Vốn · tài trợ",
    giai_doan: "mobilize",
    chi_so: "24 chương trình",
    ghi_chu: "8 chương trình đang tiếp nhận",
    viec: [
      "Quỹ và chương trình tài trợ theo lĩnh vực ưu tiên",
      "Cơ hội đầu tư và kết nối nhà đầu tư",
      "Hồ sơ dự án, pitching và sự kiện gọi vốn",
      "Theo dõi tình trạng huy động theo từng dự án",
    ],
    lien_quan: ["04", "06", "11"],
  },
  {
    ma: "09",
    ten: "Truyền thông, cộng đồng và sự kiện",
    nhan: "Lan tỏa",
    giai_doan: "impact",
    chi_so: "15 sự kiện",
    ghi_chu: "4 sự kiện trong tháng này",
    viec: [
      "Sự kiện kết nối, hội thảo và diễn đàn chuyên môn",
      "Bản tin, câu chuyện kết nối thành công và phổ biến kiến thức",
      "Cộng đồng chuyên môn theo lĩnh vực",
      "Tôn vinh sáng kiến và kết quả nổi bật của mạng lưới",
    ],
    lien_quan: ["10", "11", "04"],
  },
  {
    ma: "10",
    ten: "Quản trị mạng lưới hội thành viên",
    nhan: "Quản trị đa cấp",
    giai_doan: "impact",
    chi_so: "63 đầu mối",
    ghi_chu: "Phủ toàn quốc",
    viec: [
      "Quản lý hội thành viên và đầu mối tại địa phương",
      "Phân quyền, phân cấp theo vai trò và phạm vi",
      "Dữ liệu liên thông và đồng bộ hai chiều với hội thành viên",
      "Báo cáo và thống kê hoạt động toàn mạng lưới",
    ],
    lien_quan: ["01", "09", "11"],
  },
  {
    ma: "11",
    ten: "Trung tâm điều hành và đo lường tác động",
    nhan: "Đo tác động",
    giai_doan: "impact",
    chi_so: "12 chỉ số",
    ghi_chu: "Cập nhật hôm nay",
    viec: [
      "Bảng điều hành theo thời gian thực cho từng cấp quản trị",
      "KPI kết nối, hợp tác, vốn huy động và dự án hoàn thành",
      "Đo tác động kinh tế – xã hội và tác động KH&CN",
      "Cảnh báo, dự báo và bài học rút ra sau mỗi chu kỳ",
    ],
    lien_quan: ["06", "08", "10"],
  },
];

/* Luồng nghiệp vụ trung tâm — mỗi bước dẫn chiếu về cấu phần thực hiện */
const LUONG = [
  { ma: ["04"], ten: "Bài toán đã xác minh" },
  { ma: ["01", "03", "05"], ten: "Ghép nối chuyên gia và công nghệ" },
  { ma: ["06"], ten: "Thẩm định và lập tổ hợp thực hiện" },
  { ma: ["08"], ten: "Huy động nguồn lực" },
  { ma: ["06", "07"], ten: "Hợp đồng và triển khai" },
  { ma: ["03", "06"], ten: "Nghiệm thu và chuyển giao" },
  { ma: ["11"], ten: "Đo lường tác động" },
];

/* Phiếu ghép nối mẫu trong phần mở đầu */
const PHIEU = [
  { ma: "04", ten: "Bài toán được xác minh", chu_thich: "Hội thành viên Bắc Ninh xác nhận nhu cầu", trang_thai: "Hoàn tất", kieu: "xong" },
  { ma: "05", ten: "AI gợi ý 6 chuyên gia và 3 công nghệ", chu_thich: "Kèm lý do và nguồn dữ liệu cho từng gợi ý", trang_thai: "Đề xuất", kieu: "" },
  { ma: "01", ten: "Hội đồng chọn tổ hợp thực hiện", chu_thich: "Con người thẩm định và chịu trách nhiệm quyết định", trang_thai: "Người quyết định", kieu: "nguoi" },
  { ma: "08", ten: "Huy động 2,4 tỷ đồng", chu_thich: "Quỹ phát triển KH&CN tỉnh và doanh nghiệp đối ứng", trang_thai: "Đang chạy", kieu: "chay" },
  { ma: "06", ten: "Hợp đồng và triển khai", chu_thich: "Chờ ký kết sau khi hoàn tất huy động", trang_thai: "Chờ", kieu: "cho" },
  { ma: "11", ten: "Đo lường tác động", chu_thich: "Chốt chỉ số sau 12 tháng vận hành", trang_thai: "Chờ", kieu: "cho" },
];

const DOI_TUONG = [
  "Chuyên gia · nhà khoa học · trí thức trẻ",
  "Hội thành viên · viện · trường",
  "Doanh nghiệp · địa phương",
  "Quỹ · nhà tài trợ · nhà đầu tư",
  "Cơ quan quản lý · đối tác quốc tế",
];

const BO_LOC: { ma: MaGiaiDoan | "tat_ca"; nhan: string }[] = [
  { ma: "tat_ca", nhan: "Tất cả 11" },
  { ma: "connect", nhan: "Connect" },
  { ma: "match", nhan: "Match" },
  { ma: "mobilize", nhan: "Mobilize" },
  { ma: "impact", nhan: "Impact" },
];

/* ============================================================
   Biểu tượng — bộ nét 1.6px, khung 24, thừa kế màu chữ
   ============================================================ */

function Bieu({ ma, size = 20 }: { ma: string; size?: number }) {
  const chung = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.6,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };
  const hinh: Record<string, React.ReactNode> = {
    "01": <><circle cx="10" cy="8" r="3.5" /><path d="M3.5 20c0-3.6 2.9-6 6.5-6 1.2 0 2.3.3 3.2.8" /><path d="m15 18 2 2 4-4.5" /></>,
    "02": <><circle cx="12" cy="5" r="2.4" /><circle cx="5" cy="18" r="2.4" /><circle cx="19" cy="18" r="2.4" /><path d="M10.4 7 6.6 15.8M13.6 7l3.8 8.8M7.4 18h9.2" /></>,
    "03": <><rect x="3" y="12" width="8" height="8" rx="1.6" /><path d="M14 4h6v6M20 4l-8.5 8.5" /></>,
    "04": <><path d="M4 5.5A1.5 1.5 0 0 1 5.5 4h9L20 9.5v9a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 18.5z" /><path d="M14 4v6h6" /><path d="M9 15h6M9 11.5h2" /></>,
    "05": <><path d="M11 3.5 12.6 8 17 9.6 12.6 11.2 11 15.6 9.4 11.2 5 9.6 9.4 8z" /><path d="M17.5 14.5v5M15 17h5" /></>,
    "06": <><rect x="4.5" y="4" width="15" height="16" rx="1.8" /><path d="M9 3.2h6v3H9z" /><path d="m8.5 12 2.2 2.2 4.6-4.6" /></>,
    "07": <><path d="M10 3v6.2L4.9 18a1.6 1.6 0 0 0 1.4 2.4h11.4a1.6 1.6 0 0 0 1.4-2.4L14 9.2V3" /><path d="M8.6 3h6.8M7.6 14.5h8.8" /></>,
    "08": <><ellipse cx="12" cy="6.5" rx="7" ry="2.8" /><path d="M5 6.5v11c0 1.6 3.1 2.8 7 2.8s7-1.2 7-2.8v-11" /><path d="M5 12c0 1.6 3.1 2.8 7 2.8s7-1.2 7-2.8" /></>,
    "09": <><path d="M4 10v4a1.5 1.5 0 0 0 1.5 1.5H8l6 4V6l-6 4H5.5A1.5 1.5 0 0 0 4 11.5z" /><path d="M17.5 9.2a4 4 0 0 1 0 5.6M20 6.7a7.5 7.5 0 0 1 0 10.6" /></>,
    "10": <><rect x="9" y="3" width="6" height="4.5" rx="1.2" /><rect x="2.5" y="16.5" width="6" height="4.5" rx="1.2" /><rect x="15.5" y="16.5" width="6" height="4.5" rx="1.2" /><path d="M12 7.5v4.5M5.5 16.5V12h13v4.5" /></>,
    "11": <><path d="M3.5 18.5a8.5 8.5 0 0 1 17 0" /><path d="m12 18.5 4.4-5.9" /><circle cx="12" cy="18.5" r="1.1" /></>,
    tim: <><circle cx="11" cy="11" r="6.5" /><path d="m16 16 4 4" /></>,
    dong: <><path d="m6 6 12 12M18 6 6 18" /></>,
    luu_y: <><circle cx="12" cy="12" r="8.5" /><path d="M12 8v5M12 16.2v.1" /></>,
    tong_quan: <><rect x="3.5" y="3.5" width="7" height="7" rx="1.4" /><rect x="13.5" y="3.5" width="7" height="7" rx="1.4" /><rect x="3.5" y="13.5" width="7" height="7" rx="1.4" /><rect x="13.5" y="13.5" width="7" height="7" rx="1.4" /></>,
    chuoi: <><path d="M3 12h18" /><path d="m16 7 5 5-5 5" /><circle cx="6" cy="12" r="2.2" /></>,
    du_lieu: <><ellipse cx="12" cy="6" rx="7.5" ry="3" /><path d="M4.5 6v12c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3V6" /><path d="M4.5 12c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3" /></>,
    he: <><circle cx="12" cy="12" r="8.5" /><path d="M12 3.5c2.5 2.4 2.5 14.6 0 17M12 3.5c-2.5 2.4-2.5 14.6 0 17M3.8 9h16.4M3.8 15h16.4" /></>,
  };
  return <svg {...chung}>{hinh[ma] ?? hinh["01"]}</svg>;
}

/* ============================================================
   Trang
   ============================================================ */

export default function Home() {
  const [loc, setLoc] = useState<MaGiaiDoan | "tat_ca">("tat_ca");
  const [tim, setTim] = useState("");
  const [sang, setSang] = useState<string | null>(null);
  const [mo, setMo] = useState<CauPhan | null>(null);
  const nutTruoc = useRef<HTMLElement | null>(null);
  const hopRef = useRef<HTMLDivElement | null>(null);

  const ket_qua = useMemo(() => {
    const q = tim.trim().toLowerCase();
    return CAU_PHAN.filter(
      (c) =>
        (loc === "tat_ca" || c.giai_doan === loc) &&
        (q === "" || `${c.ma} ${c.ten} ${c.nhan} ${c.viec.join(" ")}`.toLowerCase().includes(q)),
    );
  }, [loc, tim]);

  const moCauPhan = useCallback((c: CauPhan) => {
    nutTruoc.current = document.activeElement as HTMLElement;
    setMo(c);
  }, []);

  const dongCauPhan = useCallback(() => {
    setMo(null);
    nutTruoc.current?.focus();
  }, []);

  /* Bàn phím: Esc đóng hộp, giữ tiêu điểm bên trong hộp */
  useEffect(() => {
    if (!mo) return;
    const truoc = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    hopRef.current?.querySelector<HTMLElement>("button")?.focus();

    const xu_ly = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        dongCauPhan();
        return;
      }
      if (e.key !== "Tab" || !hopRef.current) return;
      const co_the = hopRef.current.querySelectorAll<HTMLElement>("button, a[href], input");
      if (!co_the.length) return;
      const dau = co_the[0];
      const cuoi = co_the[co_the.length - 1];
      if (e.shiftKey && document.activeElement === dau) {
        e.preventDefault();
        cuoi.focus();
      } else if (!e.shiftKey && document.activeElement === cuoi) {
        e.preventDefault();
        dau.focus();
      }
    };
    document.addEventListener("keydown", xu_ly);
    return () => {
      document.removeEventListener("keydown", xu_ly);
      document.body.style.overflow = truoc;
    };
  }, [mo, dongCauPhan]);

  /* Mã cấu phần — thành phần liên kết dùng lại khắp trang */
  const Ma = ({ ma, nhan }: { ma: string; nhan?: string }) => (
    <button
      className={`ma${sang === ma ? " sang" : ""}`}
      onMouseEnter={() => setSang(ma)}
      onMouseLeave={() => setSang(null)}
      onFocus={() => setSang(ma)}
      onBlur={() => setSang(null)}
      onClick={() => {
        const c = CAU_PHAN.find((x) => x.ma === ma);
        if (c) moCauPhan(c);
      }}
      aria-label={nhan ?? `Cấu phần ${ma}: ${CAU_PHAN.find((x) => x.ma === ma)?.ten ?? ""}`}
    >
      {ma}
    </button>
  );

  return (
    <div className="khung">
      <a className="bo-qua" href="#chinh">Bỏ qua điều hướng</a>

      {/* ---------- Cột trái: chỉ mục cấu phần ---------- */}
      <aside className="cot tren-muc">
        <a className="hieu" href="#dau-trang">
          <span className="hieu-dau" aria-hidden="true">V</span>
          <span className="hieu-ten">
            <b>VUSTA</b>
            <span>CONNECT</span>
          </span>
        </a>

        <nav className="muc-chinh" aria-label="Điều hướng theo phần">
          <a href="#tong-quan"><Bieu ma="tong_quan" size={17} />Tổng quan</a>
          <a href="#chuoi-gia-tri"><Bieu ma="chuoi" size={17} />Chuỗi tạo giá trị</a>
          <a href="#cau-phan"><Bieu ma="10" size={17} />11 cấu phần</a>
          <a href="#du-lieu"><Bieu ma="du_lieu" size={17} />Dữ liệu và hạ tầng</a>
          <a href="#he-sinh-thai"><Bieu ma="he" size={17} />Hệ sinh thái</a>
        </nav>

        <div className="chi-muc">
          <p className="chi-muc-nhan">
            <span>Chỉ mục cấu phần</span>
            <span>01–11</span>
          </p>
          {CAU_PHAN.map((c) => (
            <button
              key={c.ma}
              className={`chi-muc-hang${sang === c.ma ? " sang" : ""}`}
              onMouseEnter={() => setSang(c.ma)}
              onMouseLeave={() => setSang(null)}
              onFocus={() => setSang(c.ma)}
              onBlur={() => setSang(null)}
              onClick={() => moCauPhan(c)}
            >
              <b>{c.ma}</b>
              <span>{c.ten}</span>
            </button>
          ))}
        </div>

        <p className="cot-chan">
          <b>Phiên bản mô phỏng 08/2026</b>
          Số liệu hiển thị là dữ liệu mô phỏng, chưa phải dữ liệu vận hành.
        </p>
      </aside>

      {/* ---------- Không gian làm việc ---------- */}
      <div className="lam-viec" id="dau-trang">
        <header className="thanh-tren">
          <div className="thanh-tren-ten">
            <b>Không gian điều hành</b>
            <span>Hạ tầng số dùng chung do VUSTA chủ trì</span>
          </div>
          <label className="o-tim">
            <Bieu ma="tim" size={18} />
            <span className="an-nhin">Tìm trong 11 cấu phần</span>
            <input
              type="search"
              value={tim}
              onChange={(e) => setTim(e.target.value)}
              placeholder="Tìm cấu phần, năng lực, nghiệp vụ…"
            />
          </label>
          <button className="nut nut-chinh">Đăng bài toán</button>
        </header>

        <main className="noi-dung" id="chinh">
          {/* ---------- Mở đầu ---------- */}
          <section className="mo-dau" id="tong-quan" aria-labelledby="tuyen-ngon-title">
            <div className="tuyen-ngon tren-muc">
              <span className="nhan-nho">VUSTA CONNECT · Hạ tầng số dùng chung</span>
              <h1 id="tuyen-ngon-title">
                Kết nối trí tuệ –<br />
                <em>Kiến tạo giá trị</em>
              </h1>
              <p>
                Một điểm vào duy nhất cho 11 cấu phần: tìm đúng chuyên gia, ghép đúng công nghệ,
                huy động đúng nguồn lực cho những bài toán có thật — và đo được kết quả.
              </p>
              <div className="mo-dau-nut">
                <button className="nut nut-chinh">Đăng bài toán</button>
                <a className="nut nut-phu" href="#cau-phan">Xem 11 cấu phần</a>
              </div>
              <div className="doi-tuong">
                {DOI_TUONG.map((d) => (
                  <span key={d}>{d}</span>
                ))}
              </div>
            </div>

            {/* Phiếu ghép nối: một bài toán đi hết chuỗi, dẫn chiếu theo mã cấu phần */}
            <div className="phieu">
              <div className="phieu-dau">
                <span className="nhan-nho">Phiếu ghép nối</span>
                <span className="phieu-ma">BT-2026-0184</span>
              </div>
              <h2 className="phieu-de">
                Giám sát chất lượng nước mặt theo thời gian thực cho khu công nghiệp
              </h2>
              <p className="phieu-nguon">Doanh nghiệp môi trường · Bắc Ninh · mở ngày 12/07/2026</p>

              <div className="chuoi">
                {PHIEU.map((b) => (
                  <div
                    key={b.ma + b.ten}
                    className={`mat-xich${b.kieu === "nguoi" ? " nguoi" : ""}${b.kieu === "cho" ? " mat-xich-cho" : ""}`}
                  >
                    <div><Ma ma={b.ma} /></div>
                    <div className="mat-xich-than">
                      <b>{b.ten}</b>
                      <small>{b.chu_thich}</small>
                    </div>
                    <span className={`trang-thai ${b.kieu}`}>{b.trang_thai}</span>
                  </div>
                ))}
              </div>

              <p className="phieu-chan">
                Mỗi bước dẫn chiếu về cấu phần thực hiện. Di chuột hoặc chọn một mã để thấy cấu phần
                đó ở mọi vị trí trên trang.
              </p>
            </div>
          </section>

          <p className="mo-phong">
            <Bieu ma="luu_y" size={18} />
            <span>
              <b>Đây là bản mô phỏng giao diện.</b> Toàn bộ số liệu, hồ sơ và phiếu ghép nối trên
              trang là dữ liệu giả định để minh họa luồng sử dụng; khi vận hành sẽ thay bằng dữ liệu
              thật do các đơn vị quản trị tại nguồn.
            </span>
          </p>

          {/* ---------- Chuỗi tạo giá trị ---------- */}
          <section className="doan" id="chuoi-gia-tri" aria-labelledby="chuoi-title">
            <div className="doan-dau">
              <div>
                <span className="nhan-nho">Chuỗi tạo giá trị</span>
                <h2 id="chuoi-title">Bốn giai đoạn, mười một cấu phần</h2>
                <p>
                  Mỗi giai đoạn sở hữu một nhóm cấu phần. Màu ấm dần theo hướng đi của chuỗi, từ kết
                  nối đến tác động.
                </p>
              </div>
            </div>
            <div className="chuoi-gd">
              {GIAI_DOAN.map((g) => (
                <div className="gd" key={g.ma}>
                  <div className="gd-dau">
                    <b>{g.ten}</b>
                    <span>{g.viet}</span>
                  </div>
                  <p>{g.mo_ta}</p>
                  <div className="gd-ma">
                    {g.cau_phan.map((m) => (
                      <Ma key={m} ma={m} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* ---------- 11 cấu phần ---------- */}
          <section className="doan" id="cau-phan" aria-labelledby="cau-phan-title">
            <div className="doan-dau">
              <div>
                <span className="nhan-nho">Kiến trúc chức năng</span>
                <h2 id="cau-phan-title">11 cấu phần cốt lõi</h2>
              </div>
              <div className="loc" role="group" aria-label="Lọc cấu phần theo giai đoạn">
                {BO_LOC.map((b) => (
                  <button
                    key={b.ma}
                    aria-pressed={loc === b.ma}
                    onClick={() => setLoc(b.ma)}
                  >
                    {b.nhan}
                  </button>
                ))}
              </div>
            </div>

            <div className="luoi">
              {ket_qua.map((c) => (
                <button
                  key={c.ma}
                  className={`the gd-${c.giai_doan}${sang === c.ma ? " sang" : ""}`}
                  onMouseEnter={() => setSang(c.ma)}
                  onMouseLeave={() => setSang(null)}
                  onFocus={() => setSang(c.ma)}
                  onBlur={() => setSang(null)}
                  onClick={() => moCauPhan(c)}
                >
                  <div className="the-dau">
                    <span className="the-so">{c.ma}</span>
                    <span className="the-bieu"><Bieu ma={c.ma} /></span>
                  </div>
                  <div>
                    <h3 className="the-ten">{c.ten}</h3>
                    <span className="the-nhan">{c.nhan}</span>
                  </div>
                  <div className="the-chan">
                    <b>{c.chi_so}</b>
                    <small>{c.ghi_chu}</small>
                  </div>
                </button>
              ))}

              {ket_qua.length === 0 && (
                <div className="rong">
                  <b>Không có cấu phần nào khớp với “{tim}”.</b>
                  Thử một từ khóa khác, hoặc chọn lại bộ lọc giai đoạn.
                </div>
              )}
            </div>
          </section>

          {/* ---------- Luồng nghiệp vụ trung tâm ---------- */}
          <section className="doan" aria-labelledby="luong-title">
            <div className="doan-dau">
              <div>
                <span className="nhan-nho">Luồng nghiệp vụ trung tâm</span>
                <h2 id="luong-title">Một bài toán đi qua những cấu phần nào</h2>
                <p>
                  Đây là đường đi chuẩn của một nhu cầu thực tế. Mã trên mỗi bước là cấu phần chịu
                  trách nhiệm thực hiện bước đó.
                </p>
              </div>
            </div>
            <ol className="luong">
              {LUONG.map((b) => (
                <li
                  key={b.ten}
                  className={`buoc${b.ma.some((m) => m === sang) ? " sang" : ""}`}
                >
                  <span className="buoc-ma">
                    {b.ma.map((m) => (
                      <Ma key={m} ma={m} />
                    ))}
                  </span>
                  <b>{b.ten}</b>
                </li>
              ))}
            </ol>
          </section>

          {/* ---------- Dữ liệu và hạ tầng ---------- */}
          <section className="doan" id="du-lieu" aria-labelledby="du-lieu-title">
            <div className="doan-dau">
              <div>
                <span className="nhan-nho">Lớp dữ liệu và liên thông</span>
                <h2 id="du-lieu-title">Khai báo một lần, dùng chung toàn mạng lưới</h2>
              </div>
            </div>
            <div className="cap-doi">
              <div className="khoi khoi-muc tren-muc">
                <span className="nhan-nho">Data &amp; Integration Layer</span>
                <h3>Dữ liệu được quản trị tại nơi phát sinh</h3>
                <p>
                  Hội thành viên, viện và trường giữ quyền quản trị dữ liệu của mình. Nền tảng chỉ
                  chuẩn hóa cách mô tả và cách trao đổi, để không đơn vị nào phải nhập lại dữ liệu đã
                  có.
                </p>
                <div className="chuan">
                  <div className="chuan-hang">
                    <span>Định danh</span>
                    <div className="the-nho">
                      <span>ORCID</span><span>DOI</span><span>ROR</span><span>ISNI</span><span>Định danh VUSTA</span>
                    </div>
                  </div>
                  <div className="chuan-hang">
                    <span>Mô tả dữ liệu</span>
                    <div className="the-nho">
                      <span>Knowledge Graph</span><span>Taxonomy</span><span>Metadata</span><span>Nguồn gốc</span><span>Chất lượng dữ liệu</span>
                    </div>
                  </div>
                  <div className="chuan-hang">
                    <span>Trao đổi</span>
                    <div className="the-nho">
                      <span>API Gateway</span><span>Nhập liệu hàng loạt</span><span>Quản trị đồng ý</span><span>Phân quyền theo mục đích</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="khoi">
                <span className="nhan-nho">Hạ tầng nền tảng</span>
                <h3>Mô-đun, API-first, an toàn theo thiết kế</h3>
                <p>
                  Từng cấu phần triển khai độc lập và ghép dần theo lộ trình, không phải chờ toàn bộ
                  hệ thống hoàn thiện mới đưa vào sử dụng.
                </p>
                <div className="chuan">
                  <div className="chuan-hang">
                    <span>Kiến trúc</span>
                    <div className="the-nho">
                      <span>Web-first</span><span>Mô-đun</span><span>API-first</span><span>Cloud / hybrid</span>
                    </div>
                  </div>
                  <div className="chuan-hang">
                    <span>An toàn</span>
                    <div className="the-nho">
                      <span>MFA / RBAC</span><span>Mã hóa</span><span>Nhật ký kiểm toán</span><span>Sao lưu và khôi phục</span><span>Giám sát an toàn</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ---------- Hệ sinh thái và nguyên tắc ---------- */}
          <section className="doan" id="he-sinh-thai" aria-labelledby="he-title">
            <div className="doan-dau">
              <div>
                <span className="nhan-nho">Hệ sinh thái liên thông</span>
                <h2 id="he-title">Nối vào những hệ thống đã có</h2>
              </div>
            </div>
            <div className="cap-doi">
              <div className="khoi">
                <div className="he-sinh-thai">
                  <div>
                    <h4>Trong nước</h4>
                    <ul>
                      <li>CSDL và cổng thông tin KH&amp;CN quốc gia</li>
                      <li>Sàn giao dịch công nghệ</li>
                      <li>Hệ thống bộ, ngành và địa phương</li>
                      <li>Viện, trường và tổ chức KH&amp;CN</li>
                      <li>Doanh nghiệp, hiệp hội, quỹ và tổ chức tài trợ</li>
                    </ul>
                  </div>
                  <div>
                    <h4>Quốc tế</h4>
                    <ul>
                      <li>Research intelligence và expert network</li>
                      <li>Innovation matching</li>
                      <li>Funding &amp; projects</li>
                      <li>Mạng lưới liên hiệp hội khoa học các nước</li>
                      <li>Hệ thống định danh mở</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="khoi">
                <span className="nhan-nho">Nguyên tắc xuyên suốt</span>
                <h3>Ba cam kết không thay đổi</h3>
                <div className="nguyen-tac">
                  <div>
                    <b>AI đề xuất, con người quyết định</b>
                    <p>
                      Mọi gợi ý ghép nối đều kèm lý do và nguồn dữ liệu. Người thẩm định là người
                      chịu trách nhiệm về quyết định cuối cùng.
                    </p>
                  </div>
                  <div>
                    <b>Không nhập liệu lặp</b>
                    <p>
                      Dữ liệu được quản trị tại nơi phát sinh và liên thông theo chuẩn chung, kèm
                      quản trị đồng ý và phân quyền theo mục đích sử dụng.
                    </p>
                  </div>
                  <div>
                    <b>Đo bằng kết quả thật</b>
                    <p>
                      Hợp đồng ký kết, vốn huy động, nhiệm vụ hoàn thành, công nghệ chuyển giao và
                      hiệu quả kinh tế – xã hội.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <footer className="chan-trang">
            <span>VUSTA CONNECT · Sơ đồ định vị kiến trúc chuẩn hóa · Phiên bản 08/2026</span>
            <span>Sơ đồ định vị, không thay thế thiết kế kỹ thuật chi tiết</span>
          </footer>
        </main>
      </div>

      {/* ---------- Hộp chi tiết cấu phần ---------- */}
      {mo && (
        <div className="man" role="presentation" onMouseDown={dongCauPhan}>
          <div
            ref={hopRef}
            className={`hop gd-${mo.giai_doan}`}
            role="dialog"
            aria-modal="true"
            aria-labelledby="hop-title"
            onMouseDown={(e) => e.stopPropagation()}
          >
            <button className="hop-dong" onClick={dongCauPhan} aria-label="Đóng chi tiết cấu phần">
              <Bieu ma="dong" size={19} />
            </button>

            <div className="hop-dau">
              <span className="hop-so" aria-hidden="true">{mo.ma}</span>
              <div>
                <span className="nhan-nho">Cấu phần {mo.ma} · {mo.nhan}</span>
                <h2 id="hop-title">{mo.ten}</h2>
              </div>
            </div>

            <div className="hop-than">
              <ul className="hop-viec">
                {mo.viec.map((v) => (
                  <li key={v}>{v}</li>
                ))}
              </ul>

              <div className="hop-so-lieu">
                <div>
                  <strong>{mo.chi_so}</strong>
                  <small>Quy mô hiện tại (mô phỏng)</small>
                </div>
                <div>
                  <strong>{mo.ghi_chu}</strong>
                  <small>Trạng thái</small>
                </div>
              </div>

              <div className="hop-lien-quan">
                <span>Liên thông trực tiếp với</span>
                {mo.lien_quan.map((m) => (
                  <Ma key={m} ma={m} />
                ))}
              </div>

              <button className="nut nut-chinh">Mở không gian làm việc</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
