import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "El Pino Realm | CityHouseMore",
  description:
    "Hồ sơ riêng của El Pino Realm – dự án được CityHouseMore tư vấn cải tạo năm 2025.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi">
      <body>{children}</body>
    </html>
  );
}
