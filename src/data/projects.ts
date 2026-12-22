// proyek yang ditampilkan di portofolio
export const projects = [
  {
    title: "Solution Corp Store",
    status: "Live",
    image: "/screenshots/store.webp",
    stack: ["Next.js", "TypeScript", "MUI", "Prisma", "MySQL", "Docker"],
    description:
      "Web toko sterno untuk hotel, restoran, dan katering. Pesanan masuk ke WhatsApp admin dan tercatat di dashboard.",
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
      "Dashboard operasional: POS, stok, piutang, hutang, sampai laba rugi. Akun demo: demo / demo123.",
    links: [
      { label: "Coba demo", href: "https://demo.solutioncorp.id" },
      {
        label: "GitHub",
        href: "https://github.com/AdamPerdana/solutioncorp-admin",
      },
    ],
  },
];
