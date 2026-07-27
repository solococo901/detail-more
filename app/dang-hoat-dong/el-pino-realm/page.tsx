import type { Metadata } from "next";
import ElPinoProjectPage from "@/components/ElPinoProjectPage";

export const metadata: Metadata = {
  title: "CityHouse – El Pino Realm | Dự án đang vận hành",
  description:
    "Khám phá El Pino Realm tại trung tâm Quận 1 và cách CityHouse phát triển, định vị, quản lý và vận hành tài sản.",
  alternates: {
    canonical: "/dang-hoat-dong/el-pino-realm",
  },
};

export default function ElPinoRealmPage() {
  return <ElPinoProjectPage />;
}
