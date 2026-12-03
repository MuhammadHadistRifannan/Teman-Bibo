/**
 * Tujuan setelah masuk (?lanjut=...). Hanya path internal yang diterima,
 * supaya tautan /masuk tidak bisa dipakai untuk melempar orang ke situs lain.
 */
export function safeNext(value: string | null | undefined): string | null {
  if (!value || !value.startsWith("/") || value.startsWith("//") || value.startsWith("/\\")) return null;
  return value;
}
