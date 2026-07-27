import type { Metadata } from "next";
import ProjectDirectoryPage from "@/components/ProjectDirectoryPage";

export const metadata: Metadata = {
  title: "Dự án đang hoạt động | CityHouseMore",
  description: "Danh mục dự án đang hoạt động và phạm vi CityHouseMore thực hiện tại từng tòa nhà.",
};

export default function ActiveProjectsPage() {
  return <ProjectDirectoryPage status="active" />;
}
