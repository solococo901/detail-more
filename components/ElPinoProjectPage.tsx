"use client";

import Image from "next/image";
import { FormEvent, useEffect, useState } from "react";
import { getProjectBySlug } from "@/data/projects";

type IconName =
  | "arrow"
  | "building"
  | "calendar"
  | "chevron"
  | "close"
  | "design"
  | "facebook"
  | "instagram"
  | "location"
  | "mail"
  | "menu"
  | "operation"
  | "phone"
  | "pool"
  | "revenue"
  | "shield"
  | "target"
  | "users";

const images = {
  lobby:
    "https://cityhousemore.com/uploads/gallery/gallery-1782188135493-691986.webp",
  night:
    "https://cityhousemore.com/uploads/gallery/gallery-1782187684074-337283.webp",
  skyline:
    "https://cityhousemore.com/uploads/gallery/gallery-1782187684473-982303.webp",
  facade:
    "https://cityhousemore.com/uploads/gallery/gallery-1782187684828-414997.webp",
  roomOne:
    "https://cityhousemore.com/uploads/gallery/gallery-1782187711706-191051.webp",
  roomTwo:
    "https://cityhousemore.com/uploads/gallery/gallery-1782187838422-541409.webp",
  roomThree:
    "https://cityhousemore.com/uploads/gallery/gallery-1782187873672-716831.webp",
  roomFour:
    "https://cityhousemore.com/uploads/gallery/gallery-1782187820017-12749.webp",
  roomFive:
    "https://cityhousemore.com/uploads/gallery/gallery-1782187746397-589314.webp",
};

const gallery = [
  { src: images.lobby, alt: "Sảnh El Pino Realm phong cách đen trắng" },
  { src: images.night, alt: "El Pino Realm về đêm gần chợ Bến Thành" },
  { src: images.skyline, alt: "Toàn cảnh trung tâm Quận 1 từ El Pino Realm" },
  { src: images.facade, alt: "Mặt tiền El Pino Realm tại Phó Đức Chính" },
  { src: images.roomOne, alt: "Căn hộ studio đầy đủ bếp và phòng khách" },
  { src: images.roomTwo, alt: "Căn hộ có tầm nhìn đô thị" },
  { src: images.roomThree, alt: "Phòng ngủ twin tại El Pino Realm" },
  { src: images.roomFour, alt: "Không gian căn hộ một phòng ngủ" },
  { src: images.roomFive, alt: "Phòng khách và phòng ngủ phong cách tối giản" },
];

const rooms = [
  {
    name: "Standard Studio",
    subtitle: "City View",
    area: "23 m²",
    guests: "2 khách",
    price: "Từ 1.800.000 VNĐ",
    image: images.roomThree,
  },
  {
    name: "Superior Studio",
    subtitle: "City View",
    area: "40 m²",
    guests: "2 khách",
    price: "Từ 2.250.000 VNĐ",
    image: images.roomOne,
  },
  {
    name: "Deluxe Studio",
    subtitle: "Private Balcony",
    area: "43 m²",
    guests: "2 khách",
    price: "Từ 2.520.000 VNĐ",
    image: images.roomFive,
  },
  {
    name: "One Bedroom",
    subtitle: "Bitexco Skyline",
    area: "Junior Suite",
    guests: "2 khách",
    price: "Từ 2.970.000 VNĐ",
    image: images.roomFour,
  },
];

const nearby = [
  { name: "Bảo tàng Mỹ thuật", distance: "66 m" },
  { name: "Chợ Bến Thành", distance: "228 m" },
  { name: "Takashimaya", distance: "340 m" },
  { name: "Ga Metro Bến Thành", distance: "450 m" },
];


function requireProject(slug: string) {
  const project = getProjectBySlug(slug);

  if (!project) {
    throw new Error(`Không tìm thấy dữ liệu dự án: ${slug}`);
  }

  return project;
}

const currentProject = requireProject("el-pino-realm");

function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.7,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };

  const paths: Record<IconName, React.ReactNode> = {
    arrow: <><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></>,
    building: <><path d="M4 21h16"/><path d="M6 21V4h9v17"/><path d="M15 8h3v13"/><path d="M9 8h3M9 12h3M9 16h3"/></>,
    calendar: <><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/></>,
    chevron: <path d="m9 18 6-6-6-6"/>,
    close: <><path d="M6 6l12 12M18 6 6 18"/></>,
    design: <><path d="m4 20 4.5-1 10-10a2.12 2.12 0 0 0-3-3l-10 10L4 20Z"/><path d="m13.5 7.5 3 3"/></>,
    facebook: <path d="M14 8h3V4h-3c-3 0-5 2-5 5v3H6v4h3v5h4v-5h3l1-4h-4V9c0-.6.4-1 1-1Z"/>,
    instagram: <><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".7" fill="currentColor" stroke="none"/></>,
    location: <><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></>,
    mail: <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></>,
    menu: <><path d="M4 7h16M4 12h16M4 17h16"/></>,
    operation: <><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-2.8 2.8-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.6v.2h-4V21a1.7 1.7 0 0 0-1-1.6 1.7 1.7 0 0 0-1.9.3l-.1.1L4.2 17l.1-.1a1.7 1.7 0 0 0 .3-1.9A1.7 1.7 0 0 0 3 14H2.8v-4H3a1.7 1.7 0 0 0 1.6-1 1.7 1.7 0 0 0-.3-1.9L4.2 7 7 4.2l.1.1A1.7 1.7 0 0 0 9 4.6 1.7 1.7 0 0 0 10 3v-.2h4V3a1.7 1.7 0 0 0 1 1.6 1.7 1.7 0 0 0 1.9-.3l.1-.1L19.8 7l-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.6 1h.2v4H21a1.7 1.7 0 0 0-1.6 1Z"/></>,
    phone: <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.4 19.4 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.4 2.1L8.1 10a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.6 1.9Z"/>,
    pool: <><path d="M2 17c2 0 2-1 4-1s2 1 4 1 2-1 4-1 2 1 4 1 2-1 4-1"/><path d="M2 21c2 0 2-1 4-1s2 1 4 1 2-1 4-1 2 1 4 1 2-1 4-1"/><path d="M8 14V6a2 2 0 0 1 4 0v1M8 10h7"/></>,
    revenue: <><path d="M3 3v18h18"/><path d="m7 16 4-5 3 3 5-7"/></>,
    shield: <><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/></>,
    target: <><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/><path d="M12 2v3M22 12h-3M12 22v-3M2 12h3"/></>,
    users: <><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/></>,
  };

  return <svg {...common}>{paths[name]}</svg>;
}

export default function ElPinoProjectPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [galleryIndex, setGalleryIndex] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    document.body.style.overflow = galleryIndex !== null ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [galleryIndex]);

  const submitForm = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <main>
      

      <div className={`mobileDrawer ${menuOpen ? "isOpen" : ""}`} aria-hidden={!menuOpen}>
        <button className="drawerBackdrop" aria-label="Đóng menu" onClick={() => setMenuOpen(false)} />
        <div className="drawerPanel">
          <div className="drawerTop">
            <span className="drawerTitle">CITYHOUSE MORE</span>
            <button type="button" onClick={() => setMenuOpen(false)} aria-label="Đóng menu">
              <Icon name="close" size={25} />
            </button>
          </div>
          <nav>
            {[
              ["Tư vấn", "#services"],
              ["Đang hoạt động", "/dang-hoat-dong"],
              ["Sắp hoạt động", "/sap-hoat-dong"],
              ["Bất động sản", "#product"],
              ["Về hệ thống", "/dang-hoat-dong"],
              ["Liên hệ", "#contact"],
            ].map(([item, href]) => (
              <a key={item} href={href} onClick={() => setMenuOpen(false)}>
                {item} <Icon name="chevron" size={18} />
              </a>
            ))}
          </nav>
          <a className="button buttonSolid drawerCta" href="#contact" onClick={() => setMenuOpen(false)}>
            Nhận tư vấn tài sản <Icon name="arrow" size={18} />
          </a>
        </div>
      </div>

      <section id="top" className="heroSection">
        <div className="shell">
          <div className="breadcrumb">
            <a href="#top">Trang chủ</a><span>/</span><a href="#overview">Đang hoạt động</a><span>/</span><strong>El Pino Realm</strong>
          </div>

          <div className="heroGallery">
            <button className="heroMain galleryButton" onClick={() => setGalleryIndex(0)} aria-label="Xem ảnh sảnh dự án">
              <Image src={images.lobby} alt="Sảnh El Pino Realm" fill priority sizes="(max-width: 900px) 100vw, 66vw" />
            </button>
            <button className="heroSmall galleryButton" onClick={() => setGalleryIndex(1)} aria-label="Xem ảnh dự án ban đêm">
              <Image src={images.night} alt="El Pino Realm về đêm" fill priority sizes="(max-width: 900px) 50vw, 33vw" />
            </button>
            <button className="heroSmall galleryButton" onClick={() => setGalleryIndex(3)} aria-label="Xem ảnh mặt tiền dự án">
              <Image src={images.facade} alt="Mặt tiền El Pino Realm" fill priority sizes="(max-width: 900px) 50vw, 33vw" />
              <span className="viewAll">+6 <em>Xem thêm</em></span>
            </button>
          </div>

          <div className="heroContent">
            <div className="heroTitleBlock">
              <div className="eyebrow"><span /> Dự án đang hoạt động · Tư vấn cải tạo 2025</div>
              <h1>CityHouse<br /><em>El Pino Realm</em></h1>
            </div>
            <div className="heroSummary">
              <p>
                Một dự án cải tạo tại trung tâm Quận 1, nơi giá trị vị trí, bản sắc Indochine và định hướng nâng cấp không gian được kết nối thành một sản phẩm lưu trú có nhận diện rõ ràng.
              </p>
              <div className="heroMeta">
                <span><Icon name="location" size={18} /> 70–74 Phó Đức Chính, Quận 1</span>
                <span><Icon name="design" size={18} /> CityHouseMore tư vấn cải tạo năm 2025</span>
              </div>
              <div className="heroButtons">
                <a className="button buttonSolid" href="#contact">Đánh giá tài sản của tôi <Icon name="arrow" size={18} /></a>
                <a className="textLink" href="#product">Khám phá sản phẩm <Icon name="arrow" size={17} /></a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="overview" className="overviewSection sectionSpace">
        <div className="shell overviewGrid">
          <div className="sectionIntro stickyIntro">
            <span className="sectionNumber">01</span>
            <p className="kicker">Tổng quan dự án</p>
            <h2>Một tài sản đô thị được kể bằng <em>ngôn ngữ di sản</em>.</h2>
          </div>
          <div className="overviewBody">
            <p className="leadText">
              Đối diện Bảo tàng Mỹ thuật TP.HCM, El Pino Realm sở hữu lợi thế hiếm có về vị trí, bối cảnh văn hóa và khả năng tiếp cận các trung tâm thương mại – du lịch quan trọng của thành phố.
            </p>
            <p>
              Năm 2025, CityHouseMore tham gia tư vấn cải tạo El Pino Realm theo hướng tôn trọng bản sắc Indochine hiện hữu, đồng thời rà soát công năng, trải nghiệm không gian và các hạng mục ưu tiên để tài sản phù hợp hơn với nhu cầu lưu trú đô thị hiện đại.
            </p>

            <div className="factGrid">
              <article><Icon name="location" /><span>Vị trí</span><strong>Trung tâm Quận 1</strong></article>
              <article><Icon name="building" /><span>Mô hình</span><strong>Căn hộ dịch vụ</strong></article>
              <article><Icon name="design" /><span>Phong cách</span><strong>Modern Indochine</strong></article>
              <article><Icon name="design" /><span>Vai trò</span><strong>Tư vấn cải tạo 2025</strong></article>
            </div>
          </div>
        </div>
      </section>

      <section id="story" className="storySection">
        <div className="storyMedia">
          <Image src={images.facade} alt="Mặt tiền El Pino Realm" fill sizes="(max-width: 900px) 100vw, 50vw" />
        </div>
        <div className="storyContent">
          <span className="sectionNumber light">02</span>
          <p className="kicker light">Bài toán cải tạo</p>
          <h2>Không chỉ làm mới hình ảnh. Cần nâng cấp <em>khả năng khai thác của tài sản.</em></h2>
          <p>
            Với một tài sản đang hoạt động tại khu vực trung tâm, phương án cải tạo cần cân bằng ba mục tiêu: giữ bản sắc đã có, xử lý những điểm chưa tối ưu và hạn chế gián đoạn hoạt động kinh doanh.
          </p>
          <div className="storyList">
            <div><span>01</span><p><strong>Giữ lại giá trị nhận diện</strong> thay vì thay đổi toàn bộ và làm mất đi câu chuyện vốn có của tài sản.</p></div>
            <div><span>02</span><p><strong>Tối ưu công năng hiện hữu</strong> để từng hạng mục cải tạo phục vụ trực tiếp cho trải nghiệm khách và hiệu quả khai thác.</p></div>
            <div><span>03</span><p><strong>Ưu tiên ngân sách hợp lý</strong> theo mức độ tác động, khả năng thi công và kế hoạch vận hành của dự án.</p></div>
          </div>
        </div>
      </section>

      <section id="approach" className="approachSection sectionSpace">
        <div className="shell">
          <div className="headingRow">
            <div>
              <span className="sectionNumber">03</span>
              <p className="kicker">Giải pháp CityHouse</p>
            </div>
            <h2>Từ hiện trạng tài sản đến <em>một sản phẩm có thể vận hành.</em></h2>
          </div>

          <div className="processGrid">
            {[
              { no: "01", icon: "target" as IconName, title: "Khảo sát hiện trạng", text: "Rà soát kiến trúc, nội thất, luồng di chuyển và các điểm ảnh hưởng trực tiếp đến trải nghiệm khách." },
              { no: "02", icon: "building" as IconName, title: "Phân tích công năng", text: "Đánh giá cách sử dụng diện tích, cơ cấu phòng và mối liên hệ giữa không gian công cộng với khu lưu trú." },
              { no: "03", icon: "design" as IconName, title: "Định hướng concept", text: "Phát triển ngôn ngữ Indochine đương đại dựa trên bản sắc sẵn có thay vì áp đặt một hình ảnh hoàn toàn mới." },
              { no: "04", icon: "operation" as IconName, title: "Danh mục cải tạo", text: "Phân nhóm hạng mục theo mức độ ưu tiên, tác động đến sản phẩm và khả năng triển khai trong thực tế." },
              { no: "05", icon: "revenue" as IconName, title: "Kiểm soát hiệu quả", text: "Đối chiếu đề xuất với ngân sách, thời gian, giá trị sử dụng và khả năng hỗ trợ hoạt động kinh doanh." },
              { no: "06", icon: "shield" as IconName, title: "Tiêu chuẩn bàn giao", text: "Xây dựng các tiêu chí nghiệm thu và khuyến nghị sử dụng để duy trì chất lượng sau khi hoàn thiện cải tạo." },
            ].map((item) => (
              <article className="processCard" key={item.no}>
                <div className="processTop"><span>{item.no}</span><Icon name={item.icon} size={25} /></div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="services" className="operationSection sectionSpace">
        <div className="shell operationGrid">
          <div className="operationHeading">
            <span className="sectionNumber light">04</span>
            <p className="kicker light">Phạm vi tư vấn</p>
            <h2>Một phương án cải tạo có logic, <em>không phải danh sách hạng mục rời rạc.</em></h2>
            <p>CityHouseMore kết nối hiện trạng, công năng, định vị sản phẩm và khả năng vận hành để mỗi đề xuất cải tạo đều có mục tiêu sử dụng rõ ràng.</p>
          </div>
          <div className="operationItems">
            {[
              ["01", "Existing Asset Review", "Khảo sát hiện trạng và nhận diện các khu vực cần giữ lại, cải thiện hoặc tái tổ chức."],
              ["02", "Space & Product Strategy", "Định hướng công năng, trải nghiệm và mức độ ưu tiên của từng không gian trong tổng thể sản phẩm."],
              ["03", "Renovation Direction", "Đề xuất ngôn ngữ thiết kế, vật liệu, chi tiết nhận diện và nguyên tắc triển khai cải tạo."],
              ["04", "Handover Readiness", "Thiết lập tiêu chí hoàn thiện và khuyến nghị để dự án sẵn sàng trở lại hoạt động sau cải tạo."],
            ].map(([no, title, text]) => (
              <article key={no}>
                <span>{no}</span>
                <div><h3>{title}</h3><p>{text}</p></div>
                <Icon name="arrow" size={22} />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="metricsSection">
        <div className="shell">
          <div className="metricsNote">SỐ LIỆU MINH HỌA GIAO DIỆN — CẦN THAY BẰNG DỮ LIỆU VẬN HÀNH THỰC TẾ</div>
          <div className="metricsGrid">
            <article><strong>78<sup>%</sup></strong><span>Công suất phòng mục tiêu</span></article>
            <article><strong>2,4<sup>tr</sup></strong><span>Giá phòng bình quân tham chiếu</span></article>
            <article><strong>18<sup>%</sup></strong><span>Tăng trưởng doanh thu mục tiêu</span></article>
            <article><strong>24<sup>/7</sup></strong><span>Hệ thống quản lý vận hành</span></article>
          </div>
        </div>
      </section>

      <section id="project-record" className=" sectionSpace operationSection">
        <div className="shell ">
          <div className="headingRow operationHeading">
            <div>
              <span className="sectionNumber light">05</span>
              <p className="kicker light">Dấu mốc tại dự án</p>
            </div>
            <h2><em>{currentProject.name}</em></h2>
          </div>

          <div className="projectRecordLayout">
            <div className="operationHeading">
            <h2>CityHouse <br /> <em>tham gia cải tạo</em></h2>
            <p>CityHouseMore kết nối hiện trạng, công năng, định vị sản phẩm và khả năng vận hành để mỗi đề xuất cải tạo đều có mục tiêu sử dụng rõ ràng.</p>
          </div>

            <div className="projectRecordCard">
              <div className="projectRecordTop">
                <span>Hồ sơ hợp tác</span>
                <em>{currentProject.status === "active" ? "Đang hoạt động" : "Sắp hoạt động"}</em>
              </div>
              <h3>{currentProject.name}</h3>
              <div className="engagementList">
                {currentProject.engagements.map((engagement, index) => (
                  <article key={`${engagement.service}-${engagement.year ?? index}`}>
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <div>
                      <p>Phạm vi CityHouseMore</p>
                      <strong>{engagement.service}</strong>
                    </div>
                    <time>{engagement.year ?? "Đang triển khai"}</time>
                  </article>
                ))}
              </div>
              <p className="projectRecordNote">
                Với El Pino Realm, dữ liệu chính xác là <strong>Tư vấn cải tạo năm 2025</strong>. Không hiển thị các dự án Nest MK, City Oasis, Bellita hoặc các dự án khác trong hồ sơ chi tiết này.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="product" className="productSection sectionSpace">
        <div className="shell">
          <div className="headingRow productHeading">
            <div>
              <span className="sectionNumber">06</span>
              <p className="kicker">Cơ cấu sản phẩm</p>
            </div>
            <h2>Mỗi loại phòng phục vụ <em>một nhu cầu lưu trú cụ thể.</em></h2>
          </div>

          <div className="roomGrid">
            {rooms.map((room, index) => (
              <article className="roomCard" key={room.name}>
                <button className="roomImage" onClick={() => setGalleryIndex(gallery.findIndex((item) => item.src === room.image))} aria-label={`Xem ảnh ${room.name}`}>
                  <Image src={room.image} alt={`${room.name} ${room.subtitle}`} fill sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 25vw" />
                  <span>0{index + 1}</span>
                </button>
                <div className="roomInfo">
                  <p>{room.subtitle}</p>
                  <h3>{room.name}</h3>
                  <div><span>{room.area}</span><span>{room.guests}</span></div>
                  <strong>{room.price}</strong>
                </div>
              </article>
            ))}
          </div>
          <div className="centerAction"><a className="button buttonOutline" href="#contact">Trao đổi phương án sản phẩm <Icon name="arrow" size={18} /></a></div>
        </div>
      </section>

      <section className="locationSection">
        <div className="locationCopy">
          <span className="sectionNumber light">07</span>
          <p className="kicker light">Lợi thế vị trí</p>
          <h2>Ở giữa dòng chảy <em>thương mại, nghệ thuật và du lịch.</em></h2>
          <p>Vị trí trên đường Phó Đức Chính giúp dự án kết nối nhanh với khu vực Bến Thành, phố đi bộ Nguyễn Huệ và các điểm đến văn hóa trung tâm.</p>
          <div className="nearbyList">
            {nearby.map((item, index) => (
              <div key={item.name}><span>0{index + 1}</span><strong>{item.name}</strong><em>{item.distance}</em></div>
            ))}
          </div>
        </div>
        <div className="locationImage">
          <Image src={images.skyline} alt="Vị trí El Pino Realm giữa trung tâm Quận 1" fill sizes="(max-width: 900px) 100vw, 52vw" />
          <span className="mapPin"><i /><strong>EL PINO<br />REALM</strong></span>
        </div>
      </section>

      <section className="gallerySection sectionSpace">
        <div className="shell">
          <div className="galleryHeading">
            <div><span className="sectionNumber">08</span><p className="kicker">Không gian dự án</p></div>
            <h2>Một bảng màu trầm tĩnh, <em>đủ nhận diện và không phô trương.</em></h2>
          </div>
          <div className="masonryGallery">
            {gallery.slice(0, 6).map((item, index) => (
              <button key={item.src} onClick={() => setGalleryIndex(index)} aria-label={`Mở ảnh ${index + 1}`}>
                <Image src={item.src} alt={item.alt} fill sizes="(max-width: 700px) 100vw, 33vw" />
              </button>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="contactSection">
        <div className="contactVisual">
          <Image src={images.lobby} alt="Không gian sảnh El Pino Realm" fill sizes="(max-width: 900px) 100vw, 48vw" />
          <div className="contactVisualOverlay">
            <span>CityHouse More</span>
            <p>Apartment · Hotel · Office</p>
          </div>
        </div>
        <div className="contactFormWrap">
          <p className="kicker">Dành cho Quý Chủ đầu tư</p>
          <h2>Tài sản của Quý vị phù hợp với <em>mô hình nào?</em></h2>
          <p className="contactLead">Cung cấp một vài thông tin cơ bản. CityHouseMore sẽ liên hệ để trao đổi về hiện trạng, mô hình và mục tiêu dòng tiền.</p>

          {submitted ? (
            <div className="successMessage">
              <span>✓</span>
              <h3>Thông tin đã được ghi nhận</h3>
              <p>Đây là trạng thái minh họa phía giao diện. Hãy kết nối form với API hoặc CRM của CityHouseMore khi triển khai thực tế.</p>
              <button type="button" className="textLink" onClick={() => setSubmitted(false)}>Gửi một yêu cầu khác <Icon name="arrow" size={17} /></button>
            </div>
          ) : (
            <form onSubmit={submitForm}>
              <div className="formRow">
                <label>Họ và tên<input required name="name" placeholder="Nguyễn Văn A" /></label>
                <label>Số điện thoại<input required name="phone" type="tel" placeholder="09xx xxx xxx" /></label>
              </div>
              <label>Loại tài sản
                <select name="propertyType" defaultValue="">
                  <option value="" disabled>Chọn loại tài sản</option>
                  <option>Tòa nhà hiện hữu</option>
                  <option>Đất phát triển mới</option>
                  <option>Khách sạn / căn hộ dịch vụ</option>
                  <option>Văn phòng cho thuê</option>
                </select>
              </label>
              <label>Thông tin cần trao đổi<textarea name="message" rows={4} placeholder="Vị trí, quy mô, hiện trạng và mục tiêu của Quý Chủ đầu tư..." /></label>
              <button className="button buttonSolid formSubmit" type="submit">Nhận đánh giá sơ bộ <Icon name="arrow" size={18} /></button>
              <small>Bằng việc gửi thông tin, Quý vị đồng ý để CityHouseMore liên hệ tư vấn.</small>
            </form>
          )}
        </div>
      </section>


      {galleryIndex !== null && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label="Thư viện hình ảnh">
          <button className="lightboxClose" type="button" onClick={() => setGalleryIndex(null)} aria-label="Đóng thư viện"><Icon name="close" size={27} /></button>
          <button className="lightboxPrev" type="button" onClick={() => setGalleryIndex((galleryIndex - 1 + gallery.length) % gallery.length)} aria-label="Ảnh trước">‹</button>
          <div className="lightboxImage"><Image src={gallery[galleryIndex].src} alt={gallery[galleryIndex].alt} fill sizes="95vw" /></div>
          <button className="lightboxNext" type="button" onClick={() => setGalleryIndex((galleryIndex + 1) % gallery.length)} aria-label="Ảnh tiếp theo">›</button>
          <span className="lightboxCount">{String(galleryIndex + 1).padStart(2, "0")} / {String(gallery.length).padStart(2, "0")}</span>
        </div>
      )}
    </main>


    <script src="https://widget.stepx.vn/chatbot-widget.iife.js"></script>
<script>
  window.initChatbotWidget({"channelId":"cmv501kj1001n1hjhmr46zdh8","agentId":"cmv501kak001g1hjhxjll411q","mode":"live"});
</script>
  );
}
