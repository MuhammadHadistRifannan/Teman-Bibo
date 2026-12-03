import type { Metadata } from "next";

import { RoleHome } from "@/components/auth/role-home";

export const metadata: Metadata = { title: "Beranda Satgas" };

export default function SatgasPage() {
  return (
    <RoleHome
      role="SATGAS"
      path="/satgas"
      coming={["Antrean kasus yang dieskalasi", "Ringkasan kasus dan riwayat tindakan BK", "Catatan tindak lanjut resmi"]}
    />
  );
}
