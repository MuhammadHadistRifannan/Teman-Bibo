# PRD — Aplikasi Perlindungan Korban Perundungan Sekolah

Dec 1, 2026 · @Bennedistus

## 1. Ringkasan dan Latar Belakang

Aplikasi ini (**Teman Bibo**) memastikan laporan perundungan di sekolah sampai ke guru BK yang dipercaya korban, dan otomatis naik ke Satgas bila tidak ditangani tepat waktu.

**Masalah.** Korban sering tidak melapor karena takut diancam pelaku, dan laporan yang masuk tidak selalu ditindaklanjuti. Permendikbudristek 46/2023 sudah mewajibkan [TPPK di sekolah dan Satgas di pemda](https://www.detik.com/edu/edutainment/d-7017200/kemendikbudristek-bongkar-jumlah-kasus-tiga-dosa-besar-di-satuan-pendidikan), tetapi P2G menilai [TPPK masih administratif dan formalitas](https://www.medcom.id/pendidikan/news-pendidikan/4baOX62K-permendikbudristek-46-2023-tak-mampu-bendung-kekerasan-di-sekolah-p2g-hanya-formalitas). Studi lain mencatat [siswa enggan melapor karena takut, malu, atau tidak tahu mekanisme yang aman](https://dirdosen.budiluhur.ac.id/0314049302/2025-2026%20Gasal/Bidang%20C/2025-1%2003%20Laporan%20Akhir%20PkM.pdf).

**Celah yang diisi produk ini.** Kanal lapor sudah banyak. Yang belum terjamin adalah akuntabilitas tindak lanjut: siapa yang menangani, dalam berapa lama, dan apa yang terjadi bila dibiarkan.

**Kesesuaian tema.** Techcomfest 2027, Sub-Tema 1 (Smart Governance & Public Service, SDG 16): transparansi, akuntabilitas, dan efisiensi pelayanan publik. Nilai utama produk ini adalah akuntabilitas penanganan laporan di layanan pendidikan.

**Prinsip desain.**

- Korban memilih siapa yang tahu identitasnya (anonim atau terlihat).
- Setiap akses ke laporan tercatat dan tidak bisa dihapus.
- Eskalasi bergantung pada tenggat sistem, bukan pada kemauan baik satu orang.
- Data anak seminimal mungkin. Aplikasi tidak menyimpan alamat rumah korban atau terlapor.

## 2. Tujuan, Non-Tujuan, dan Metrik

Tujuan MVP: korban bisa melapor dengan aman, BK menanganinya lewat chat, dan kasus yang terlambat naik ke Satgas tanpa campur tangan manusia.

**Tujuan**

1. Siswa bisa membuat laporan anonim atau terlihat dalam kurang dari 3 menit.
2. Laporan terlihat hanya dibuka BK setelah menyetujui kesepakatan kerahasiaan.
3. Setiap laporan punya tenggat respons; terlambat berarti eskalasi otomatis.
4. Korban berstatus mendesak ditangani lebih dulu.
5. Sekolah dan publik melihat statistik penanganan tanpa identitas korban.

**Non-tujuan (tidak dibangun di MVP)**

- Posting otomatis ke Instagram atau media sosial (risiko identitas anak dan pencemaran nama baik; diganti dashboard statistik anonim).
- Menyimpan atau menampilkan alamat rumah korban dan terlapor.
- Diagnosis atau penilaian klinis kesehatan mental.
- Penjatuhan sanksi hukum oleh aplikasi; sanksi tetap oleh sekolah atau pihak berwenang.
- Aplikasi mobile native dan integrasi WhatsApp resmi (tahap lanjutan).

**Metrik keberhasilan (target desain, dapat disesuaikan dengan SOP sekolah)**

| Metrik | Target | Cara ukur |
| --- | --- | --- |
| Waktu konfirmasi BK | ≤ 24 jam | selisih waktu laporan masuk dan status Dikonfirmasi |
| Kasus lewat tenggat yang tereskalasi otomatis | 100% | log eskalasi vs daftar kasus terlambat |
| Akses laporan yang tercatat di log | 100% | log audit |
| Kasus mendesak ditangani lebih dulu | 100% muncul di urutan teratas BK | uji manual di demo |
| Alur inti berjalan tanpa error | 0 bug fatal | uji sebelum submit |

## 3. Pengguna dan Peran

Empat peran: tiga dari rancangan awal (siswa, guru BK, Satgas) dan satu tambahan, admin sekolah, yang dibutuhkan untuk memverifikasi BK dan mengelola akun.

| Peran | Siapa | Tujuan utama |
| --- | --- | --- |
| Siswa | Pelapor atau korban | Melapor dengan aman, memantau status, berkonsultasi dengan BK |
| Guru BK | Penerima laporan terpercaya | Menangani laporan dan konseling lewat chat, mencatat tindak lanjut |
| Satgas | Anggota Satgas PPKSP atau TPPK tingkat lanjut | Menerima kasus eskalasi dan menindaklanjuti secara resmi |
| Admin sekolah (tambahan) | Operator sekolah atau dinas | Memverifikasi akun BK dan Satgas, melihat dashboard statistik |

**Matriks hak akses**

| Data / aksi | Siswa | Guru BK | Satgas | Admin |
| --- | --- | --- | --- | --- |
| Buat laporan | ya | tidak | tidak | tidak |
| Lihat laporan sendiri | ya | tidak | tidak | tidak |
| Lihat laporan terlihat yang ditujukan kepadanya | tidak | ya, setelah menyetujui kesepakatan | hanya setelah eskalasi | tidak |
| Lihat identitas pelapor anonim | tidak ada | tidak | tidak | tidak |
| Chat konseling dalam utas laporan | ya | ya | hanya bila ditugaskan | tidak |
| Lihat status check-in siswa | ya (milik sendiri) | ya, bila siswa mengizinkan | hanya ringkasan kasus eskalasi | tidak |
| Ubah status penanganan | tidak | ya | ya | tidak |
| Lihat log audit | tidak | log laporannya sendiri | log kasus yang ditugaskan | semua |
| Dashboard statistik | tidak | ya (sekolahnya) | ya | ya |

## 4. Cakupan MVP dan Prioritas

MVP harus selesai dan ter-hosting sebelum 18 Desember 2026 pukul 23.59 WIB. P0 wajib ada di demo, P1 dikerjakan bila waktu cukup, P2 hanya disebut sebagai pengembangan lanjutan.

| Fitur | Prioritas | Catatan |
| --- | --- | --- |
| Login dan peran (siswa, BK, Satgas, admin) | P0 | Auth.js, peran di database |
| Buat laporan anonim atau terlihat + kode laporan | P0 | Kode untuk memantau tanpa identitas |
| Pilih penerima BK terverifikasi | P0 | Daftar BK dari admin |
| Kesepakatan kerahasiaan + log akses | P0 | Persetujuan digital, log tidak bisa dihapus |
| Tiket status + tenggat respons | P0 | Diterima, Dikonfirmasi, Ditangani, Selesai, Dieskalasi |
| Chat konseling di dalam laporan | P0 | Polling dulu |
| Eskalasi otomatis ke Satgas | P0 | Cron memeriksa tenggat |
| Check-in status dan banner kasus mendesak | P1 | Berbasis aturan, bukan diagnosis |
| Unggah gambar dan dokumen privat | P1 | Penyimpanan privat, signed URL |
| Dashboard statistik anonim | P1 | Jumlah laporan, persen tertangani, waktu respons |
| Panel Satgas untuk kasus eskalasi | P1 | Ringkasan kasus, bukan alamat |
| Notifikasi WhatsApp | P2 | Opsional, isi minimal, tahap lanjutan |
| Chat real-time (WebSocket) | P2 | Ganti polling bila hosting siap |
| Peta lokasi | P2 | Ditunda, risiko privasi tinggi |
| Ekspor laporan PDF | P2 | Opsional |

## 5. Alur Pengguna

Setiap laporan bergerak lewat lima status; kasus yang terlambat atau memburuk selalu berakhir di Satgas, tidak berhenti di satu orang.

&#91;embedded content: alur status laporan · 5 status, 1 keputusan\]

Gambar di atas menunjukkan jalur utama; langkah rincinya sebagai berikut.

1. **Lapor.** Siswa memilih anonim atau terlihat, memilih BK terverifikasi, dan mengirim laporan. Laporan anonim mendapat kode untuk memantau tanpa login identitas.
2. **Diterima.** Sistem menetapkan tenggat respons (bawaan 24 jam untuk konfirmasi; lebih pendek untuk kasus dengan status mendesak).
3. **Dikonfirmasi.** BK menyetujui kesepakatan kerahasiaan, lalu menekan Konfirmasi. Persetujuan dan waktu tercatat di log audit.
4. **Ditangani.** BK mengisi penilaian awal, berkonsultasi lewat chat, mencatat tindakan, dan dapat mengajak tatap muka. Sistem mengingatkan BK untuk cek ulang kondisi korban.
5. **Selesai atau lanjut.** Kasus ditutup hanya dengan alasan dan konfirmasi korban. Bila korban belum setuju, kasus kembali ke penanganan.
6. **Eskalasi.** Bila tenggat terlewat, kondisi memburuk, atau BK menandai kasus berat, status berubah menjadi Dieskalasi dan masuk antrean Satgas dengan ringkasan kasus, tanpa alamat rumah.
7. **Satgas.** Satgas mencatat tindak lanjut resmi dan berkoordinasi dengan sekolah atau dinas di luar aplikasi.

## 6. Kebutuhan Fungsional

Setiap kebutuhan punya ID agar mudah diuji dan dirujuk di tugas pengerjaan. Tenggat dan angka waktu adalah nilai bawaan yang bisa diubah admin.

| ID | Kebutuhan | Prioritas |
| --- | --- | --- |
| AUTH-1 | Pengguna login dengan akun; peran siswa, BK, Satgas, admin disimpan di database | P0 |
| AUTH-2 | Akun BK dan Satgas hanya aktif setelah diverifikasi admin | P0 |
| LAP-1 | Siswa membuat laporan: jenis perundungan, kronologi, dan pilihan anonim atau terlihat | P0 |
| LAP-2 | Laporan anonim mendapat kode laporan; pelapor memantau dan membalas lewat kode tanpa identitas | P0 |
| LAP-3 | Siswa memilih penerima dari daftar BK terverifikasi di sekolahnya | P0 |
| LAP-4 | Siswa melihat status laporannya (Diterima, Dikonfirmasi, Ditangani, Selesai, Dieskalasi) | P0 |
| KER-1 | BK wajib menyetujui kesepakatan kerahasiaan sebelum membuka laporan terlihat; persetujuan dan waktu tercatat | P0 |
| KER-2 | Sistem mencatat setiap pembukaan laporan atau lampiran di log audit yang tidak bisa dihapus | P0 |
| BK-1 | BK melihat daftar kasus dengan hitung mundur tenggat dan urutan prioritas | P0 |
| BK-2 | BK menekan Konfirmasi (target 24 jam), mengisi penilaian awal, dan mencatat tindakan | P0 |
| BK-3 | BK tidak bisa menutup kasus tanpa alasan; status Selesai butuh konfirmasi korban | P0 |
| CHAT-1 | Utas chat per laporan antara siswa (atau kode anonim) dan BK; polling berkala | P0 |
| CHAT-2 | Lampiran gambar atau PDF, dibatasi jenis dan ukuran, disimpan privat | P1 |
| CHAT-3 | BK dapat mengajukan jadwal tatap muka di dalam utas | P1 |
| CHK-1 | Siswa mengisi check-in singkat (aman, butuh dukungan, mendesak) dan memberi izin BK melihatnya | P1 |
| CHK-2 | Status mendesak memunculkan banner persisten di halaman BK dengan tenggat lebih pendek | P1 |
| CHK-3 | Siswa dengan status mendesak melihat kontak bantuan darurat yang tersedia | P1 |
| ESK-1 | Cron memeriksa tenggat; kasus terlambat otomatis menjadi Dieskalasi dan masuk antrean Satgas | P0 |
| ESK-2 | Eskalasi juga dipicu manual oleh BK untuk kasus berat | P0 |
| SAT-1 | Satgas melihat ringkasan kasus eskalasi (kronologi dan tindakan BK) tanpa data pribadi berlebihan | P1 |
| SAT-2 | Satgas mencatat tindak lanjut resmi dan dapat membuat laporan ke email instansi | P1 |
| DSB-1 | Dashboard publik anonim per sekolah: jumlah laporan, persen tertangani, waktu respons rata-rata, kasus terlewat tenggat | P1 |
| ADM-1 | Admin memverifikasi BK dan Satgas, mengatur tenggat bawaan, melihat seluruh log audit | P0 |

## 7. Kebutuhan Non-Fungsional

Karena datanya menyangkut anak dan kondisi mental, keamanan dan privasi menjadi syarat utama, bukan tambahan. Rulebook juga mewajibkan peserta bertanggung jawab atas keamanan data pengguna.

**Keamanan**

- Kata sandi di-hash, sesi aman, HTTPS di seluruh halaman.
- Otorisasi diperiksa di server untuk setiap permintaan, bukan hanya disembunyikan di tampilan.
- File lampiran disimpan privat dan hanya diakses lewat tautan bertanda tangan berumur pendek.
- Metadata gambar (EXIF) dihapus saat unggah.
- Pembatasan laju (rate limit) pada login, pembuatan laporan, dan pengiriman pesan.
- Log audit tambah-saja (append-only): siapa, aksi, objek, dan waktu.

**Privasi data anak**

- Minimisasi data: tidak ada alamat rumah, nomor telepon wajib, atau data orang tua di MVP.
- Laporan anonim tidak menyimpan hubungan ke identitas pelapor yang bisa dibaca BK atau Satgas.
- Status check-in dibagikan ke BK hanya dengan persetujuan siswa.
- Data demo memakai data dummy. Penggunaan data nyata di produksi perlu kajian hukum (UU PDP, perlindungan anak) dan kerja sama resmi dengan sekolah atau dinas.
- Kata "diagnosis" tidak dipakai di antarmuka; check-in disebut "tanda perlu perhatian".

**Kinerja dan keandalan**

- Halaman utama termuat cepat di jaringan seluler dan responsif untuk layar HP.
- Alur inti (login, lapor, BK menangani, eskalasi) berjalan tanpa error fatal di tautan hosting.
- Cron eskalasi berjalan sesuai jadwal dan tidak memproses kasus yang sama dua kali.

**Aksesibilitas dan kegunaan**

- Kontras warna memadai, ukuran tombol cukup untuk layar sentuh, label formulir jelas.
- Bahasa antarmuka Indonesia yang sederhana dan tidak menghakimi.

## 8. Model Data

Sembilan tabel inti menopang seluruh alur. Skema di bawah adalah titik awal dalam Prisma (PostgreSQL); nama dan tipe bisa disesuaikan saat implementasi.

- **User, School:** akun, peran, dan sekolah. Siswa anonim tidak butuh baris User yang terhubung ke laporan.
- **Report:** laporan, status, tenggat, dan penerima BK. Untuk laporan anonim, `reporterId` kosong dan akses lewat `trackingCode`.
- **ReportMessage, Attachment:** utas chat dan lampiran privat.
- **ConfidentialityAgreement, AuditLog:** persetujuan BK dan log akses tambah-saja.
- **CheckIn, Escalation:** check-in siswa dan riwayat eskalasi ke Satgas.

```prisma
enum Role { STUDENT BK SATGAS ADMIN }
enum ReportStatus { RECEIVED CONFIRMED IN_PROGRESS RESOLVED ESCALATED }
enum CheckInLevel { SAFE NEEDS_SUPPORT URGENT }

model School {
  id    String @id @default(cuid())
  name  String
  users User[]
}

model User {
  id         String  @id @default(cuid())
  email      String  @unique
  passwordHash String
  name       String
  role       Role
  verified   Boolean @default(false)   // BK/Satgas aktif setelah diverifikasi admin
  schoolId   String?
  school     School? @relation(fields: [schoolId], references: [id])
}

model Report {
  id            String       @id @default(cuid())
  trackingCode  String       @unique       // untuk pantau tanpa login identitas
  reporterId    String?                      // kosong jika anonim
  isAnonymous   Boolean
  bkId          String                       // penerima terpercaya
  schoolId      String
  type          String                       // fisik/verbal/siber/lainnya
  description   String
  status        ReportStatus @default(RECEIVED)
  respondBy     DateTime                     // tenggat respons
  confirmedAt   DateTime?
  resolvedAt    DateTime?
  closeReason   String?
  createdAt     DateTime     @default(now())
  messages      ReportMessage[]
  escalations   Escalation[]
}

model ReportMessage {
  id        String   @id @default(cuid())
  reportId  String
  report    Report   @relation(fields: [reportId], references: [id])
  senderRole Role                             // STUDENT atau BK atau SATGAS
  body      String
  createdAt DateTime @default(now())
  attachments Attachment[]
}

model Attachment {
  id         String @id @default(cuid())
  messageId  String
  message    ReportMessage @relation(fields: [messageId], references: [id])
  storageKey String                          // lokasi di penyimpanan privat
  mimeType   String
  sizeBytes  Int
}

model ConfidentialityAgreement {
  id       String   @id @default(cuid())
  userId   String                             // BK/Satgas yang menyetujui
  reportId String
  acceptedAt DateTime @default(now())
}

model AuditLog {
  id        String   @id @default(cuid())
  actorId   String
  action    String                            // OPEN_REPORT, OPEN_FILE, CHANGE_STATUS, ...
  objectId  String
  createdAt DateTime @default(now())
  // tambah-saja: tidak ada update/delete di aplikasi
}

model CheckIn {
  id        String       @id @default(cuid())
  userId    String
  level     CheckInLevel
  sharedWithBk Boolean   @default(false)      // izin siswa
  createdAt DateTime     @default(now())
}

model Escalation {
  id        String   @id @default(cuid())
  reportId  String
  report    Report   @relation(fields: [reportId], references: [id])
  reason    String                            // OVERDUE, MANUAL, WORSENED
  assignedSatgasId String?
  createdAt DateTime @default(now())
}
```

## 9. Arsitektur dan Tech Stack

Satu aplikasi Next.js dalam satu repo menangani tampilan, aturan bisnis, dan login; data disimpan di PostgreSQL dan lampiran di penyimpanan privat.

&#91;embedded content: arsitektur · 1 aplikasi, 3 layanan pendukung\]

Pengguna mengakses halaman, server memeriksa peran dan tenggat, sedangkan cron memicu eskalasi kasus yang terlambat.

| Lapisan | Pilihan | Alasan |
| --- | --- | --- |
| Framework | Next.js (App Router) + TypeScript | Satu repo untuk UI dan server, sesuai syarat monorepo |
| UI | Tailwind CSS + shadcn/ui | Konsisten dan cepat dibangun untuk nilai UI/UX |
| Database | PostgreSQL + Prisma | Data relasional, migrasi mudah, tipe aman |
| Login dan peran | Auth.js (atau Better Auth) | Peran siswa, BK, Satgas, admin disimpan di database |
| Chat | Polling berkala (P0); Supabase Realtime, Pusher, atau Ably (P2) | Next.js di hosting serverless tidak menjalankan WebSocket sendiri |
| Lampiran | Bucket privat + tautan bertanda tangan | Tidak ada tautan publik ke bukti |
| Tenggat dan eskalasi | Cron dari penyedia hosting memanggil endpoint terproteksi | Eskalasi tidak bergantung pada tindakan manusia |
| Hosting | Vercel + database terkelola | Cek batas paket gratis dan cron sebelum memutuskan |

**Struktur repo.** Satu monorepo: `app/` (halaman dan route), `lib/` (aturan tenggat, otorisasi, audit), `prisma/` (skema dan seed data dummy), `components/` (UI bersama). Seed membuat satu sekolah, beberapa BK dan Satgas, dan data contoh untuk video demo.

## 10. Halaman dan Panduan UI/UX

Antarmuka dibuat tenang, jelas, dan tidak menakutkan bagi siswa. Penilaian UI/UX (25%) menyoroti navigasi, konsistensi tata letak, skema warna, tipografi, dan kecepatan muat.

| Peran | Halaman | Isi utama |
| --- | --- | --- |
| Publik | Beranda | Penjelasan singkat, cara kerja, tombol Lapor dan Masuk |
| Publik | Pantau laporan | Input kode laporan, status, dan kotak pesan anonim |
| Siswa | Buat laporan | Formulir, pilihan anonim atau terlihat, pilih BK |
| Siswa | Laporan saya | Daftar laporan dan status |
| Siswa | Chat konseling | Utas pesan dan lampiran |
| Siswa | Check-in | Tiga pilihan status dan izin berbagi ke BK |
| Guru BK | Antrean kasus | Daftar dengan hitung mundur tenggat, banner kasus mendesak di atas |
| Guru BK | Detail kasus | Kesepakatan kerahasiaan, penilaian awal, tindakan, chat |
| Satgas | Kasus eskalasi | Ringkasan, riwayat tindakan BK, catatan tindak lanjut |
| Admin | Verifikasi akun | Setujui BK dan Satgas |
| Admin | Log audit | Daftar akses dan aksi |
| Publik | Dashboard statistik | Angka agregat anonim per sekolah |

**Panduan visual**

- Palet lembut dan hangat; satu warna aksen untuk tombol utama, merah hanya untuk status mendesak.
- Satu jenis huruf, ukuran bacaan nyaman di HP, kontras memadai.
- Komponen konsisten (shadcn/ui + Tailwind): kartu, tabel, badge status.
- Teks yang menenangkan dan tidak menghakimi pada halaman lapor dan check-in.
- Ikon aman dan tombol bantuan darurat selalu terlihat di halaman siswa.
- Skeleton dan status memuat agar terasa cepat; hindari gambar berat di halaman awal.

## 11. Risiko dan Mitigasi

Risiko terbesar bukan teknis, tetapi dampak pada anak jika data bocor atau salah digunakan. Poin hukum di bawah bukan nasihat hukum dan perlu diperiksa dengan dosen atau pihak yang berwenang.

| Risiko | Dampak | Mitigasi |
| --- | --- | --- |
| Identitas anak korban atau terlapor terbuka | Pembalasan, trauma, pelanggaran perlindungan data dan perlindungan anak | Minimisasi data, tanpa alamat rumah, anonim opsional, log audit, akses terbatas peran |
| Posting otomatis ke media sosial | Pencemaran nama baik, identitas anak terbuka, dinilai melanggar hukum oleh juri | Tidak dibangun; diganti dashboard statistik anonim dan eskalasi ke Satgas |
| Laporan palsu atau penyalahgunaan | Terlapor dirugikan | Proses penilaian awal oleh BK, tidak ada tindakan otomatis terhadap terlapor, jejak audit |
| Status "kritis" dianggap diagnosis | Klaim medis, kekeliruan | Istilah "tanda perlu perhatian", aturan sederhana, sediakan kontak bantuan darurat, BK melakukan penilaian |
| BK tidak responsif | Korban terabaikan | Tenggat, banner prioritas, eskalasi otomatis ke Satgas |
| Kebocoran data aplikasi | Data sensitif anak terbuka | Hash kata sandi, HTTPS, otorisasi di server, penyimpanan privat, data demo dummy |
| Hosting tidak mendukung fitur | Fitur inti gagal saat penjurian | Pilih hosting lebih awal, polling sebagai cadangan chat, uji cron sebelum submit |
| Waktu pengerjaan sempit (sekitar 17 hari) | Fitur setengah jadi | Fokus P0, tunda P2, deploy lebih awal |
| Ide mirip aplikasi lain | Nilai orisinalitas turun | Tonjolkan pembeda: tenggat, eskalasi otomatis, kesepakatan kerahasiaan, dashboard akuntabilitas |

## 12. Rencana Pengerjaan dan Pemetaan ke Rubrik

Batas pengumpulan adalah 18 Desember 2026 pukul 23.59 WIB, dan pengumuman finalis 6 Januari 2027. Jadwal di bawah menyisakan 16–18 Desember untuk uji akhir, video, dan buffer.

&#91;embedded content: jadwal 2–18 Desember 2026 · 9 pekerjaan, 1 batas submit\]

Deploy dilakukan sejak 4 Desember agar masalah hosting, cron, dan penyimpanan privat ketahuan lebih awal. Tanggal bisa digeser, tetapi urutan P0 lebih dulu tidak berubah.

**Pemetaan ke rubrik penilaian penyisihan**

| Kriteria (bobot) | Bukti di aplikasi dan demo |
| --- | --- |
| Kesesuaian tema dan solusi (25%) | Masalah jelas (korban takut melapor, laporan tidak ditindaklanjuti) dan dampak terukur lewat tenggat, eskalasi, dan dashboard akuntabilitas |
| Fungsionalitas dan kinerja web (30%) | Alur inti tanpa bug fatal di tautan hosting; cron eskalasi terbukti jalan; halaman cepat di HP |
| Desain UI/UX dan estetika (25%) | Palet tenang, komponen konsisten, banner prioritas, navigasi per peran yang jelas |
| Kelengkapan dan kualitas video demo (20%) | Skenario 3–4 menit di bagian 13: lapor, BK, eskalasi, log audit |

Untuk final (10 tim terbaik, presentasi di Politeknik Negeri Semarang pada 27 Januari 2027), peserta wajib bisa menunjukkan kode sumber dan menjelaskan bagian yang dibantu AI.

## 13. Kriteria Penerimaan dan Skenario Demo

MVP dianggap selesai bila semua kriteria berikut lolos di tautan hosting publik, bukan hanya di komputer lokal.

**Kriteria penerimaan**

- [ ] Siswa membuat laporan anonim dan menerima kode laporan; memantau status lewat kode tanpa login identitas.
- [ ] Siswa membuat laporan terlihat dan memilih BK; BK tidak bisa membuka isinya sebelum menyetujui kesepakatan kerahasiaan.
- [ ] Setiap pembukaan laporan dan lampiran muncul di log audit, dan log tidak bisa dihapus dari aplikasi.
- [ ] BK mengonfirmasi, mencatat tindakan, dan berkonsultasi lewat chat; siswa melihat status berubah.
- [ ] BK tidak bisa menutup kasus tanpa alasan, dan Selesai membutuhkan konfirmasi korban.
- [ ] Kasus yang lewat tenggat otomatis menjadi Dieskalasi dan muncul di panel Satgas.
- [ ] Check-in status mendesak memunculkan banner prioritas di halaman BK dengan tenggat lebih pendek.
- [ ] Lampiran gambar atau PDF hanya bisa dibuka oleh pihak yang terlibat di laporan.
- [ ] Dashboard statistik menampilkan angka agregat tanpa identitas.
- [ ] Aplikasi bisa diakses lancar di HP, tanpa error fatal pada alur inti.
- [ ] Repo GitHub berupa satu monorepo, video demo dapat diakses (viewer), dan tautan web publik, semuanya dikirim sebelum 18 Desember 2026 pukul 23.59 WIB.

**Skenario video demo (target 3 sampai 4 menit)**

1. Masalah: korban takut melapor dan laporan sering tidak ditindaklanjuti (15 detik).
2. Siswa membuat laporan anonim, menerima kode laporan (30 detik).
3. Siswa membuat laporan terlihat dan memilih BK; BK menyetujui kesepakatan kerahasiaan (30 detik).
4. BK mengonfirmasi, berkonsultasi lewat chat, mengirim lampiran (45 detik).
5. Check-in status mendesak: banner prioritas muncul di halaman BK (30 detik).
6. Kasus lain terlambat: eskalasi otomatis ke Satgas, Satgas melihat ringkasan (45 detik).
7. Log audit dan dashboard statistik anonim (30 detik).
8. Penutup: dampak dan rencana pengembangan (15 detik).

**Sources**

- [Kemendikbudristek, tiga dosa besar dan Permendikbudristek 46/2023 (detik.com)](https://www.detik.com/edu/edutainment/d-7017200/kemendikbudristek-bongkar-jumlah-kasus-tiga-dosa-besar-di-satuan-pendidikan)
- [P2G: Permendikbudristek 46/2023 dinilai formalitas (Medcom)](https://www.medcom.id/pendidikan/news-pendidikan/4baOX62K-permendikbudristek-46-2023-tak-mampu-bendung-kekerasan-di-sekolah-p2g-hanya-formalitas)
- [Inovasi mobile application pelaporan bullying (Budi Luhur)](https://dirdosen.budiluhur.ac.id/0314049302/2025-2026%20Gasal/Bidang%20C/2025-1%2003%20Laporan%20Akhir%20PkM.pdf)
- [Rulebook Web Application Techcomfest 2027](https://techcomfest.ukmpcc.org/competition/web-application)
