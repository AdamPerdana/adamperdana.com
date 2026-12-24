// proyek yang ditampilkan di portofolio
export const projects = [
  {
    title: "Solution Corp Store",
    status: "Live",
    image: "/screenshots/store.webp",
    stack: ["Next.js", "TypeScript", "MUI", "Prisma", "MySQL", "Docker"],
    description:
      "Storefront katalog B2B dan checkout pengumpul leads, lengkap dengan admin panel untuk kelola produk, pantau trafik pengunjung, dan tracking follow-up.",
    links: [
      { label: "Lihat website", href: "https://solutioncorp.id" },
      {
        label: "GitHub",
        href: "https://github.com/AdamPerdana/solutioncorp-store",
      },
    ],
  },
  {
    title: "Solution Corp Admin",
    status: "Ada demo",
    image: "/screenshots/admin.webp",
    stack: ["NestJS", "React", "MUI", "Prisma", "MySQL", "Docker"],
    description:
      "Dashboard operasional internal: POS, mutasi stok, piutang/hutang, sampai laporan laba rugi. Feel free coba akun demo: demo / demo123.",
    links: [
      { label: "Coba demo", href: "https://demo.solutioncorp.id" },
      {
        label: "GitHub",
        href: "https://github.com/AdamPerdana/solutioncorp-admin",
      },
    ],
  },
];
