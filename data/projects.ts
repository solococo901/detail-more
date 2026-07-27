export type ProjectStatus = "active" | "upcoming";

export type ProjectEngagement = {
  service: string;
  year?: number;
};

export type ProjectRecord = {
  slug: string;
  name: string;
  status: ProjectStatus;
  engagements: ProjectEngagement[];
};

export const projects: ProjectRecord[] = [
  {
    slug: "nest-mk",
    name: "Nest MK",
    status: "active",
    engagements: [
      { service: "Tư vấn khai thác vận hành", year: 2015 },
      { service: "Tư vấn cải tạo", year: 2024 },
    ],
  },
  {
    slug: "emerald",
    name: "Emerald",
    status: "active",
    engagements: [{ service: "Tư vấn khai thác vận hành", year: 2018 }],
  },
  {
    slug: "cd-1",
    name: "CD 1",
    status: "active",
    engagements: [
      { service: "Tư vấn mô hình", year: 2019 },
      { service: "Khai thác vận hành", year: 2019 },
    ],
  },
  {
    slug: "nest-dc",
    name: "Nest DC",
    status: "active",
    engagements: [
      { service: "Tư vấn mô hình", year: 2019 },
      { service: "Khai thác vận hành", year: 2019 },
      { service: "Tư vấn cải tạo", year: 2025 },
    ],
  },
  {
    slug: "atelier-thao-dien",
    name: "Atelier Thảo Điền",
    status: "active",
    engagements: [{ service: "Tư vấn khai thác vận hành", year: 2020 }],
  },
  {
    slug: "kim-nguyen",
    name: "Kim Nguyên",
    status: "active",
    engagements: [
      { service: "Tư vấn mô hình", year: 2020 },
      { service: "Khai thác vận hành", year: 2020 },
    ],
  },
  {
    slug: "citylights",
    name: "CityLights",
    status: "active",
    engagements: [
      { service: "Tư vấn mô hình", year: 2020 },
      { service: "Khai thác vận hành", year: 2020 },
    ],
  },
  {
    slug: "city-oasis",
    name: "City Oasis",
    status: "active",
    engagements: [
      { service: "Tư vấn mô hình", year: 2021 },
      { service: "Khai thác vận hành", year: 2021 },
    ],
  },
  {
    slug: "abora",
    name: "Abora",
    status: "active",
    engagements: [
      { service: "Tư vấn mô hình", year: 2022 },
      { service: "Khai thác vận hành", year: 2022 },
    ],
  },
  {
    slug: "villea",
    name: "Villea",
    status: "active",
    engagements: [
      { service: "Tư vấn mô hình", year: 2022 },
      { service: "Khai thác vận hành", year: 2022 },
    ],
  },
  {
    slug: "lighthouse",
    name: "LightHouse",
    status: "active",
    engagements: [
      { service: "Tư vấn mô hình", year: 2023 },
      { service: "Khai thác vận hành", year: 2023 },
    ],
  },
  {
    slug: "mta",
    name: "M.T.A",
    status: "active",
    engagements: [
      { service: "Tư vấn mô hình", year: 2024 },
      { service: "Khai thác vận hành", year: 2024 },
    ],
  },
  {
    slug: "el-pino-realm",
    name: "El Pino Realm",
    status: "active",
    engagements: [{ service: "Tư vấn cải tạo", year: 2025 }],
  },
  {
    slug: "metro-thao-dien",
    name: "Metro Thảo Điền",
    status: "active",
    engagements: [{ service: "Tư vấn mô hình", year: 2025 }],
  },
  {
    slug: "bellita",
    name: "Bellita",
    status: "active",
    engagements: [{ service: "Tư vấn khai thác vận hành", year: 2025 }],
  },
  {
    slug: "nest-dien-bien-phu",
    name: "Nest Điện Biên Phủ",
    status: "upcoming",
    engagements: [{ service: "Tư vấn cải tạo" }],
  },
  {
    slug: "nest-metro-thao-dien",
    name: "Nest Metro Thảo Điền",
    status: "upcoming",
    engagements: [{ service: "Tư vấn mô hình" }],
  },
  {
    slug: "kabana",
    name: "Kabana",
    status: "upcoming",
    engagements: [{ service: "Tư vấn mô hình" }],
  },
  {
    slug: "villa-nord",
    name: "Villa Nord",
    status: "upcoming",
    engagements: [{ service: "Tư vấn cải tạo" }],
  },
  {
    slug: "nguyen-van-thuong",
    name: "Nguyễn Văn Thương",
    status: "upcoming",
    engagements: [{ service: "Tư vấn mô hình" }],
  },
];

export function getProjectBySlug(slug: string): ProjectRecord | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getProjectsByStatus(status: ProjectStatus): ProjectRecord[] {
  return projects.filter((project) => project.status === status);
}
