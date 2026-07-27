import { getProjectsByStatus, type ProjectStatus } from "@/data/projects";

export default function ProjectDirectoryPage({ status }: { status: ProjectStatus }) {
  const items = getProjectsByStatus(status);
  const isActive = status === "active";

  return (
    <main className="directoryPage">
      <header className="directoryHeader">
        <div className="shell directoryHeaderInner">
          <a className="brand" href="/" aria-label="CityHouse More">
            <span className="brandMark">CH</span>
            <span className="brandText"><strong>CITYHOUSE</strong><small>MORE</small></span>
          </a>
          <nav>
            <a className={isActive ? "active" : ""} href="/dang-hoat-dong">Đang hoạt động</a>
            <a className={!isActive ? "active" : ""} href="/sap-hoat-dong">Sắp hoạt động</a>
          </nav>
        </div>
      </header>

      <section className="directoryHero sectionSpace">
        <div className="shell">
          <p className="kicker">Hệ thống dự án CityHouseMore</p>
          <h1>{isActive ? "Dự án đang hoạt động" : "Dự án sắp hoạt động"}</h1>
          <p>
            Mỗi dự án có một hồ sơ riêng. Trang chi tiết chỉ đọc phạm vi tư vấn, khai thác vận hành và năm tương ứng của chính tòa nhà đó.
          </p>
        </div>
      </section>

      <section className="directoryList sectionSpace">
        <div className="shell">
          <div className="directoryGrid">
            {items.map((project, index) => {
              const basePath = isActive ? "/dang-hoat-dong" : "/sap-hoat-dong";
              return (
                <a className="directoryCard" href={`${basePath}/${project.slug}`} key={project.slug}>
                  <div className="directoryCardTop">
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <em>{isActive ? "Đang hoạt động" : "Sắp hoạt động"}</em>
                  </div>
                  <h2>{project.name}</h2>
                  <div className="directoryServices">
                    {project.engagements.map((engagement) => (
                      <p key={`${engagement.service}-${engagement.year ?? "pending"}`}>
                        <strong>{engagement.service}</strong>
                        <span>{engagement.year ?? "Đang triển khai"}</span>
                      </p>
                    ))}
                  </div>
                  <span className="directoryLink">Xem hồ sơ dự án →</span>
                </a>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
