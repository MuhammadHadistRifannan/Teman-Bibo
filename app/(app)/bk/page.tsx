import type { Metadata } from "next";

import { RoleHome } from "@/components/auth/role-home";

export const metadata: Metadata = { title: "Beranda guru BK" };

export default function BkPage() {
  return (
    <RoleHome
      role="BK"
      path="/bk"
      coming={["Antrean kasus dengan hitung mundur tenggat", "Kesepakatan kerahasiaan sebelum membuka laporan", "Detail kasus, tindakan, dan chat"]}
    />
  );
}
