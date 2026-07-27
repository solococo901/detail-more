import type { Metadata } from "next";
import ProjectDirectoryPage from "@/components/ProjectDirectoryPage";

export const metadata: Metadata = {
  title: "Dự án sắp hoạt động | CityHouseMore",
  description: "Danh mục dự án đang được CityHouseMore tư vấn mô hình hoặc tư vấn cải tạo.",
};

export default function UpcomingProjectsPage() {
  return <ProjectDirectoryPage status="upcoming" />;
}
