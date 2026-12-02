/**
 * Halaman awal per peran setelah masuk. Murni (tanpa akses server), jadi bisa
 * dipakai di client untuk navigasi. Ini hanya arah tujuan; setiap halaman tetap
 * memeriksa hak akses di server lewat lib/authz.ts.
 */
export function homeFor(user: { role: string; verified?: boolean | null }): string {
  if ((user.role === "BK" || user.role === "SATGAS") && !user.verified) return "/menunggu-verifikasi";
  switch (user.role) {
    case "STUDENT":
      return "/siswa";
    case "BK":
      return "/bk";
    case "SATGAS":
      return "/satgas";
    case "ADMIN":
      return "/admin/verifikasi";
    default:
      return "/";
  }
}
