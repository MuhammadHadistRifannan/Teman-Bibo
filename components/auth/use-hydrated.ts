"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/**
 * true setelah JavaScript halaman aktif. Dipakai untuk mengunci tombol kirim
 * sebelum itu: tanpa JS, browser mengirim form secara bawaan dan kata sandi
 * bisa ikut terkirim ke server tanpa validasi kita.
 */
export function useHydrated() {
  return useSyncExternalStore(subscribe, () => true, () => false);
}
