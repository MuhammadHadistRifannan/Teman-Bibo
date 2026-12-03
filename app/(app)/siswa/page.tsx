import type { Metadata } from "next";

import { RoleHome } from "@/components/auth/role-home";

export const metadata: Metadata = { title: "Beranda siswa" };

export default function SiswaPage() {
  return (
    <RoleHome
      role="STUDENT"
      path="/siswa"
      coming={["Buat laporan anonim atau dengan nama", "Laporan saya dan statusnya", "Chat konseling dengan guru BK", "Check-in perasaan"]}
    />
  );
}
