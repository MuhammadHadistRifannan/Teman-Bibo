"use client";

import { useSearchParams } from "next/navigation";

/** Pesan bila tombol Mode Demo gagal (biasanya karena seed belum dijalankan). */
export function DemoNotice() {
  if (useSearchParams().get("demo") !== "gagal") return null;
  return (
    <p className="alert alert--error" role="alert" style={{ marginBottom: "0.85rem" }}>
      Akun demo belum siap. Minta tim menjalankan seed database, lalu coba lagi.
    </p>
  );
}
