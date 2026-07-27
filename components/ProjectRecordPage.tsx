import type { ProjectRecord } from "@/data/projects";

export default function ProjectRecordPage({ project }: { project: ProjectRecord }) {
  const isActive = project.status === "active";
  const basePath = isActive ? "/dang-hoat-dong" : "/sap-hoat-dong";

  return (
    <main className="recordPage">
      <header className="directoryHeader">
        <div className="shell directoryHeaderInner">
          <a className="brand" href="/" aria-label="CityHouse More">
            <span className="brandMark">CH</span>
            <span className="brandText"><strong>CITYHOUSE</strong><small>MORE</small></span>
          </a>
          <a className="directoryBack" href={basePath}>← Trở lại danh mục</a>
        </div>
      </header>

      <section className="recordHero sectionSpace">
        <div className="shell recordHeroGrid">
          <div>
            <p className="kicker">Hồ sơ dự án</p>
            <h1>{project.name}</h1>
            <p className="recordStatus">{isActive ? "Đang hoạt động" : "Sắp hoạt động"}</p>
          </div>
          <p className="recordLead">
            Dữ liệu bên dưới chỉ thuộc về {project.name}. Nội dung hình ảnh, bài toán tài sản và kết quả chi tiết có thể được bổ sung riêng khi hồ sơ dự án hoàn thiện.
          </p>
        </div>
      </section>

      <section className="recordEngagement sectionSpace">
        <div className="shell">
          <div className="recordSectionHeading">
            <span>Phạm vi CityHouseMore</span>
            <h2>Dấu mốc hợp tác tại <em>{project.name}</em></h2>
          </div>
          <div className="recordEngagementList">
            {project.engagements.map((engagement, index) => (
              <article key={`${engagement.service}-${engagement.year ?? index}`}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{engagement.service}</h3>
                <time>{engagement.year ?? "Đang triển khai"}</time>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
