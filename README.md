<div align="center">

<img src="docs/assets/banner.svg" alt="Teman Bibo: Laporanmu sampai, dan ditindaklanjuti." width="100%" />

<br />

**Aplikasi perlindungan korban perundungan sekolah.**<br />
Laporan sampai ke guru BK yang kamu percaya, dan otomatis naik ke Satgas kalau tidak ditangani tepat waktu.

<br />

![Next.js](https://img.shields.io/badge/Next.js-16-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19-149ECA?style=for-the-badge&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38BDF8?style=for-the-badge&logo=tailwindcss&logoColor=white)
<br />
![Techcomfest 2027](https://img.shields.io/badge/Techcomfest-2027-ff8a4c?style=for-the-badge)
![SDG 16](https://img.shields.io/badge/SDG-16_Peace%2C_Justice_%26_Strong_Institutions-00689D?style=for-the-badge)
![Status](https://img.shields.io/badge/status-landing_page_selesai-cfc7ee?style=for-the-badge)

<br />

[Tentang](#-tentang-teman-bibo) ·
[Coba Sebagai Juri](#-coba-sebagai-juri) ·
[Kenalan dengan Bibo](#-kenalan-dengan-bibo) ·
[Cuplikan](#-cuplikan-landing-page) ·
[Fitur](#-fitur-utama) ·
[Cara Kerja](#-cara-kerja) ·
[Teknologi](#-arsitektur-dan-teknologi) ·
[Desain](#-sistem-desain) ·
[Menjalankan](#-menjalankan-secara-lokal) ·
[Roadmap](#-roadmap)

</div>

---

## 📦 Tautan Pengumpulan Karya

Karya untuk **Babak Penyisihan Web Application Competition Techcomfest 2027**.

| Berkas | Tautan | Status |
| --- | --- | :---: |
| 🌐 Aplikasi yang sudah di-hosting | _akan diisi setelah deploy_ | 🗓️ |
| 🎬 Video demo (Google Drive, akses viewer) | _akan diisi setelah video selesai_ | 🗓️ |
| 💻 Repositori GitHub (monorepo) | [github.com/MuhammadHadistRifannan/Teman-Bibo](https://github.com/MuhammadHadistRifannan/Teman-Bibo) | ✅ |

> [!IMPORTANT]
> **Dalam bahaya sekarang?** Jangan tunggu laporan. Hubungi langsung **SAPA 129** (KemenPPPA), WhatsApp **08111-129-129**, atau **Darurat 112**.

---

## Daftar Isi

- [Tautan Pengumpulan Karya](#-tautan-pengumpulan-karya)
- [Tentang Teman Bibo](#-tentang-teman-bibo)
  - [Tema dan sub-tema](#tema-dan-sub-tema)
  - [Masalah](#masalah)
  - [Celah yang kami isi](#celah-yang-kami-isi)
  - [Dampak yang ditawarkan](#dampak-yang-ditawarkan)
  - [Prinsip desain](#prinsip-desain)
- [Coba Sebagai Juri](#-coba-sebagai-juri)
- [Kenalan dengan Bibo](#-kenalan-dengan-bibo)
- [Cuplikan Landing Page](#-cuplikan-landing-page)
- [Fitur Utama](#-fitur-utama)
- [Cara Kerja](#-cara-kerja)
  - [Alur status laporan](#alur-status-laporan)
  - [Peran dan hak akses](#peran-dan-hak-akses)
- [Privasi dan Keamanan](#-privasi-dan-keamanan)
- [Arsitektur dan Teknologi](#-arsitektur-dan-teknologi)
  - [Model data](#model-data)
- [Sistem Desain](#-sistem-desain)
  - [Arah visual](#arah-visual)
  - [Palet warna](#palet-warna)
  - [Tombol tactile](#tombol-tactile)
  - [Koreografi scroll](#koreografi-scroll)
  - [Aksesibilitas](#aksesibilitas)
- [Struktur Proyek](#-struktur-proyek)
- [Menjalankan Secara Lokal](#-menjalankan-secara-lokal)
- [Roadmap](#-roadmap)
- [Skenario Video Demo](#-skenario-video-demo)
- [Kesesuaian dengan Kriteria Penilaian](#-kesesuaian-dengan-kriteria-penilaian)
- [Kepatuhan Ketentuan Lomba](#-kepatuhan-ketentuan-lomba)
- [Penggunaan AI dan Tanggung Jawab](#-penggunaan-ai-dan-tanggung-jawab)
- [Referensi](#-referensi)
- [Kredit](#-kredit)

---

## 🌙 Tentang Teman Bibo

**Teman Bibo** memastikan laporan perundungan di sekolah **sampai** ke guru BK yang dipercaya korban, dan **otomatis naik ke Satgas** bila tidak ditangani tepat waktu.

Dibuat untuk **Web Application Competition Techcomfest 2027**, diselenggarakan UKM Polytechnic Computer Club, Politeknik Negeri Semarang.

### Tema dan sub-tema

| | |
| --- | --- |
| **Tema utama** | *Champions of the Deep: Pioneer of Ultimate Tech Core* |
| **Tema lomba** | *Dive into the Ultimate Tech Core of Digital Innovation* |
| **Sub-tema yang dipilih** | **Sub-Tema 1: Smart Governance & Public Service**, *Web Innovation for Efficient and Transparent Public Services* |
| **SDG terkait** | **SDG 16: Peace, Justice, and Strong Institutions** |

**Kenapa Sub-Tema 1?** Layanan perlindungan siswa di sekolah adalah **layanan publik pendidikan**. Permendikbudristek 46/2023 sudah mewajibkan TPPK dan Satgas PPKSP. Masalahnya ada di **tata kelola**: tidak ada yang bisa memastikan laporan benar-benar ditangani, oleh siapa, dan dalam berapa lama. Teman Bibo menjawab tiga fokus sub-tema ini secara langsung:

| Fokus Sub-Tema 1 | Wujudnya di Teman Bibo |
| --- | --- |
| **Transparansi** | Pelapor melihat status laporannya berubah secara langsung. Publik melihat **dashboard statistik anonim** per sekolah: jumlah laporan, persen tertangani, waktu respons, dan kasus yang lewat tenggat. |
| **Akuntabilitas** | Setiap pembukaan laporan tercatat di **log audit tambah-saja**. BK wajib menyetujui **kesepakatan kerahasiaan**, dan kasus hanya bisa ditutup dengan **alasan tertulis dan persetujuan korban**. |
| **Efisiensi** | Laporan langsung masuk ke BK pilihan korban dengan **tenggat 24 jam**. Kasus yang terlambat **naik ke Satgas otomatis** tanpa birokrasi manual. |

### Masalah

<table>
<tr>
<td width="33%" align="center">

### 😨
**Takut**<br />
<sub>Pelakunya masih duduk di kelas yang sama besok pagi.</sub>

</td>
<td width="33%" align="center">

### 😶
**Malu**<br />
<sub>Rasanya lebih mudah pura-pura tidak terjadi apa-apa.</sub>

</td>
<td width="33%" align="center">

### 🧭
**Tidak tahu harus ke mana**<br />
<sub>Tidak ada jalur yang terasa aman.</sub>

</td>
</tr>
</table>

Permendikbudristek 46/2023 sudah mewajibkan **TPPK** di sekolah dan **Satgas** di pemerintah daerah. Namun P2G menilai TPPK masih administratif dan formalitas, dan studi lain mencatat siswa enggan melapor karena takut, malu, atau tidak tahu mekanisme yang aman. Laporan yang sudah masuk pun belum tentu ditindaklanjuti.

### Celah yang kami isi

Kanal lapor sudah banyak. Yang belum terjamin adalah **akuntabilitas tindak lanjut**:

| Pertanyaan | Jawaban Teman Bibo |
| --- | --- |
| Siapa yang menangani? | Guru BK **yang dipilih korban sendiri**, dari daftar BK terverifikasi |
| Dalam berapa lama? | Setiap laporan punya **tenggat**: bawaan 24 jam untuk konfirmasi, lebih pendek untuk kasus mendesak |
| Apa yang terjadi bila dibiarkan? | **Eskalasi otomatis ke Satgas PPKSP**, tanpa perlu ada yang menekan tombol |
| Siapa yang membuka laporanku? | **Log audit tambah-saja**: siapa, melakukan apa, kapan. Tidak bisa dihapus dari aplikasi |

### Dampak yang ditawarkan

| Untuk | Dampak |
| --- | --- |
| 🧒 **Siswa korban** | Bisa melapor **dalam kurang dari 3 menit**, boleh anonim, dan tahu laporannya diproses tanpa harus bertanya ke siapa pun |
| 👩‍🏫 **Guru BK** | Antrean kasus yang jelas dengan hitung mundur tenggat dan kasus mendesak di urutan teratas |
| 🛡️ **Satgas PPKSP** | Menerima kasus yang terabaikan **secara otomatis**, lengkap dengan ringkasan dan riwayat tindakan BK |
| 🏫 **Sekolah dan dinas** | Angka penanganan yang terukur sebagai dasar evaluasi TPPK |
| 🌏 **Publik dan orang tua** | Bisa menilai keseriusan sekolah menangani perundungan, **tanpa membuka identitas anak** |

**Target terukur:** konfirmasi BK ≤ 24 jam, 100% kasus lewat tenggat tereskalasi otomatis, dan 100% akses laporan tercatat di log.

### Prinsip desain

1. 🙈 **Korban memilih siapa yang tahu identitasnya**: anonim (hanya kode laporan) atau dengan nama.
2. 📜 **Setiap akses ke laporan tercatat** dan tidak bisa dihapus.
3. ⏱️ **Eskalasi bergantung pada tenggat sistem**, bukan pada kemauan baik satu orang.
4. 🏠 **Data anak seminimal mungkin**: tidak ada alamat rumah korban atau terlapor.
5. 💬 **Bahasa yang menenangkan dan tidak menghakimi**, karena pembacanya anak yang sedang terluka.

---

## 🎯 Coba Sebagai Juri

> [!NOTE]
> Fitur ini sedang dibangun (lihat [Roadmap](#-roadmap)). Bagian ini akan diperbarui dengan tautan hosting setelah deploy.

Alur Teman Bibo melibatkan empat peran dan tenggat 24 jam, jadi aplikasi menyediakan **Mode Demo** supaya seluruh alur bisa diuji dalam beberapa menit:

1. Buka halaman **Masuk**, lalu pilih **Masuk sebagai Siswa / Guru BK / Satgas / Admin**. Semua akun berisi **data dummy**, tanpa perlu mendaftar.
2. Sebagai **Siswa**, buat laporan anonim dan catat **kode laporan** yang muncul.
3. Buka **Pantau laporan**, masukkan kode itu, dan lihat statusnya *Diterima*.
4. Tekan tombol **⏩ Majukan waktu 24 jam** di panel demo.
5. Lihat statusnya berubah menjadi **Dieskalasi**. Masuk sebagai **Satgas** untuk melihat kasusnya di antrean, lalu sebagai **Admin** untuk melihat jejaknya di **log audit**.
6. Buka **Statistik** untuk melihat angka penanganan yang ikut berubah.

| Peran demo | Yang bisa dicoba |
| --- | --- |
| 🧒 Siswa | Lapor anonim / dengan nama, pilih BK, chat, check-in |
| 👩‍🏫 Guru BK | Setujui kesepakatan kerahasiaan, konfirmasi, catat tindakan, tutup kasus |
| 🛡️ Satgas | Antrean kasus eskalasi, ringkasan kasus, tindak lanjut resmi |
| 🗂️ Admin | Verifikasi akun BK dan Satgas, log audit, pengaturan tenggat |

---

## 🐘 Kenalan dengan Bibo

<table>
<tr>
<td width="44%" align="center">
<img src="docs/assets/bibo.svg" alt="Bibo, gajah kecil berwarna lavender dengan syal oranye, mengangkat surat dengan belalainya" width="300" />
</td>
<td>

**Bibo** adalah gajah kecil berwarna lavender dengan syal tangerine. Ia **mau mendengarkan tanpa menghakimi**, lalu mengantar ceritamu ke guru BK pilihanmu.

Kenapa gajah? Gajah dikenal **tidak pernah lupa** dan **selalu menjaga kawanannya**, dua hal yang ingin dijanjikan aplikasi ini: setiap laporan diingat sampai tuntas, dan tidak ada yang ditinggal sendirian.

**Kepribadian:** hangat, sabar, sedikit pemalu, selalu di pihak korban.

**Yang Bibo bawa:**
- ✉️ Surat bersegel hati: ceritamu
- 🎟️ Tiket laporan kosong: undangan untuk mulai
- 🧣 Syal tangerine: warna aksen utama aplikasi

</td>
</tr>
</table>

### Bibo itu hidup

Bibo bukan gambar diam. Semua animasinya dibuat dengan SVG dan CSS, tanpa library animasi dan tanpa file gambar tambahan.

| Ekspresi | Tampilan | Pemicu |
| --- | --- | --- |
| 👀 **Menatapmu** | <img src="docs/screenshots/bibo-look.jpg" width="220" alt="Bibo melirik ke arah kursor" /> | Pupil mengikuti posisi mouse; wajah dan alis ikut menoleh. Di HP, Bibo melirik ke sana kemari sendiri. |
| 😊 **Senang** | <img src="docs/screenshots/bibo-happy.jpg" width="220" alt="Bibo tersenyum dengan mata menyipit" /> | Kursor di atas tombol mana pun atau di atas Bibo: mata menyipit, mulut tersenyum lebar, pipi merona, badan memantul. |

**Animasi diam yang selalu berjalan** (masing-masing dengan periode berbeda supaya tidak terasa berulang):

- 🫁 bernapas pelan
- 👂 telinga mengepak
- 🙂 kepala miring kiri-kanan
- 🐘 belalai bergoyang sambil memegang surat
- 😌 berkedip
- 🌱 rambut kecil di kepala bergoyang
- 🧣 ujung syal berkibar

**Gestur acak setiap 3–6 detik:** lompat kecil 🦘, kibasan telinga cepat 👂, atau melambaikan surat ✉️.

### Teman-teman Bibo

<div align="center">
<img src="docs/screenshots/friends.jpg" alt="Dua gajah kecil duduk di dekat lentera: yang biru bercerita, yang merah muda mendengarkan" width="420" />
</div>

Di hero, dua gajah kecil duduk di dekat lentera. Yang **biru** sedang bercerita: mulutnya bergerak, alisnya naik-turun, belalainya ikut menjelaskan. Yang **merah muda** mendengarkan sambil mengangguk, dan sesekali muncul hati kecil di atas kepalanya. Adegan ini menggambarkan inti aplikasi: **bercerita itu aman, dan ada yang mendengarkan.**

> [!NOTE]
> Bibo dan seluruh ilustrasi adalah desain orisinal proyek ini, digambar langsung sebagai SVG di [`components/brand/bibo.tsx`](components/brand/bibo.tsx) dan [`components/landing/hero-planes.tsx`](components/landing/hero-planes.tsx).

---

## 📸 Cuplikan Landing Page

Landing page disusun sebagai **perjalanan satu laporan**, dari senja ke malam lalu kembali ke senja. Setiap section menyambung ke section berikutnya tanpa garis potong.

### Hero: “Berat ya, memendamnya sendirian?”

<div align="center">
<img src="docs/screenshots/hero-scroll.gif" alt="Animasi scroll hero: judul terbelah, surat Bibo terbang sebagai pesawat kertas, kamera mendongak ke langit" width="720" />
<br /><sub>Saat di-scroll, judul terbelah, surat Bibo lepas menjadi pesawat kertas, dan kamera mendongak mengikutinya ke langit.</sub>
</div>

<br />

<img src="docs/screenshots/01-hero.jpg" alt="Hero Teman Bibo: judul di tengah, Bibo di kanan, dua gajah kecil di kiri" width="100%" />

<table>
<tr>
<td width="50%"><img src="docs/screenshots/02-letter.jpg" alt="Pesawat kertas terbang menembus judul" /><br /><sub><b>Surat diantar.</b> Pesawat kertas menembus judul yang terbelah.</sub></td>
<td width="50%"><img src="docs/screenshots/03-beat.jpg" alt="Kalimat penguat: Yang terjadi padamu bukan salahmu" /><br /><sub><b>Berpihak pada korban.</b> “Yang terjadi padamu bukan salahmu. Kamu berhak merasa aman, dan Bibo ada di pihakmu.”</sub></td>
</tr>
</table>

### Perjalanan laporan

<table>
<tr>
<td width="50%"><img src="docs/screenshots/04-silence.jpg" alt="Section Banyak yang memilih diam" /><br /><sub><b>2 · Diam.</b> Tiga alasan korban tidak melapor, dengan rujukan.</sub></td>
<td width="50%"><img src="docs/screenshots/05-identity.jpg" alt="Section Kamu yang memilih siapa yang tahu, dengan tombol anonim" /><br /><sub><b>3 · Diterima.</b> Nama pelapor berganti menjadi kode <code>BIBO-7K2Q</code> huruf demi huruf saat memilih anonim.</sub></td>
</tr>
<tr>
<td width="50%"><img src="docs/screenshots/06-handled.jpg" alt="Rel kartu tahapan penanganan" /><br /><sub><b>4 · Ditangani.</b> Rel horizontal lima tahap: janji rahasia, konfirmasi, ngobrol, tatap muka, selesai.</sub></td>
<td width="50%"><img src="docs/screenshots/07-peak-wait.jpg" alt="Jam tenggat menghitung mundur" /><br /><sub><b>5 · Tenggat.</b> Jam 24 jam menghitung mundur seiring scroll. Laporan belum dibuka.</sub></td>
</tr>
<tr>
<td width="50%"><img src="docs/screenshots/08-peak-escalated.jpg" alt="Tiket pindah ke jalur Satgas dengan cap Dieskalasi otomatis" /><br /><sub><b>Puncak.</b> Tenggat habis: tiket melompat ke jalur Satgas PPKSP, dicap <i>Dieskalasi otomatis</i>, dan log audit tercatat.</sub></td>
<td width="50%"><img src="docs/screenshots/09-guarded.jpg" alt="Section Yang dijaga sejak awal" /><br /><sub><b>6 · Terjaga.</b> Log audit, tanpa alamat rumah, bukan diagnosis, angka terbuka dan nama tertutup.</sub></td>
</tr>
<tr>
<td width="50%"><img src="docs/screenshots/10-close.jpg" alt="Section penutup Ceritanya mulai dari kamu" /><br /><sub><b>7 · Mulai.</b> Bibo duduk memegang tiket kosong, ajakan melapor, dan kontak bantuan darurat.</sub></td>
<td width="50%"><img src="docs/screenshots/11-campfire.jpg" alt="Adegan api unggun penutup: Kamu nggak sendirian" /><br /><sub><b>Penutup.</b> Semua berkumpul di api unggun: “Kamu nggak sendirian.”</sub></td>
</tr>
</table>

### Di HP

<div align="center">
<img src="docs/screenshots/mobile-strip.jpg" alt="Empat tampilan landing page di HP: hero, pilihan anonim, eskalasi, dan penutup" width="100%" />
<br /><sub>Komposisi mobile disusun ulang, bukan sekadar diperkecil: tombol bertumpuk, jalur tenggat vertikal, dan Bibo di bawah tombol.</sub>
</div>

---

## ✨ Fitur Utama

Prioritas mengikuti PRD. **P0** wajib ada di demo, **P1** dikerjakan bila waktu cukup, **P2** adalah pengembangan lanjutan.

| | Fitur | Prioritas | Keterangan |
| :---: | --- | :---: | --- |
| 🔐 | Login dan peran (siswa, BK, Satgas, admin) | P0 | Peran disimpan di database |
| 🕶️ | Laporan **anonim** atau **dengan nama** + kode laporan | P0 | Pantau status dan balas pesan lewat kode, tanpa login identitas |
| 👩‍🏫 | Pilih penerima dari daftar **BK terverifikasi** | P0 | Daftar dikelola admin sekolah |
| 🤝 | **Kesepakatan kerahasiaan** + log akses | P0 | BK wajib menyetujui sebelum membuka laporan dengan nama |
| 🎫 | Tiket status + **tenggat respons** | P0 | Diterima → Dikonfirmasi → Ditangani → Selesai / Dieskalasi |
| 💬 | **Chat konseling** di dalam laporan | P0 | Polling berkala dulu |
| 🚨 | **Eskalasi otomatis** ke Satgas | P0 | pg_cron Supabase tiap menit + pengecekan saat halaman dibuka |
| 📊 | **Dashboard statistik anonim** per sekolah | **P0** | Bukti transparansi untuk Sub-Tema 1: jumlah laporan, persen tertangani, waktu respons |
| 🧑‍⚖️ | **Mode Demo** + majukan waktu | **P0** | Juri bisa menguji keempat peran dan eskalasi tanpa menunggu 24 jam |
| 🩷 | Check-in status + banner kasus mendesak | P1 | Berbasis aturan, **bukan diagnosis** |
| 📎 | Unggah gambar dan dokumen privat | P1 | Penyimpanan privat, tautan bertanda tangan, EXIF dihapus |
| 🛡️ | Panel Satgas untuk kasus eskalasi | P1 | Ringkasan kasus, tanpa alamat |
| 📱 | Notifikasi WhatsApp | P2 | Opsional, isi minimal |
| ⚡ | Chat real-time (WebSocket) | P2 | Pengganti polling |

**Yang sengaja tidak dibangun:** posting otomatis ke media sosial (risiko identitas anak dan pencemaran nama baik), penyimpanan alamat rumah, diagnosis kesehatan mental, dan penjatuhan sanksi oleh aplikasi.

---

## 🔄 Cara Kerja

### Alur status laporan

Setiap laporan bergerak lewat lima status. Kasus yang terlambat atau memburuk **selalu berakhir di Satgas**, tidak berhenti di satu orang.

```mermaid
stateDiagram-v2
    direction LR
    [*] --> Diterima: Siswa mengirim laporan<br/>(anonim / dengan nama)
    Diterima --> Dikonfirmasi: BK setuju kerahasiaan<br/>lalu menekan Konfirmasi
    Diterima --> Dieskalasi: ⏱️ Tenggat 24 jam habis
    Dikonfirmasi --> Ditangani: Penilaian awal,<br/>chat, tatap muka
    Ditangani --> Selesai: Alasan tertulis<br/>+ korban setuju
    Selesai --> Ditangani: Korban belum setuju
    Ditangani --> Dieskalasi: Kasus berat / memburuk
    Dieskalasi --> [*]: Satgas PPKSP<br/>menindaklanjuti resmi
    Selesai --> [*]
```

1. **Lapor.** Siswa memilih anonim atau dengan nama, memilih BK terverifikasi, dan mengirim laporan. Laporan anonim mendapat **kode laporan**.
2. **Diterima.** Sistem menetapkan tenggat respons: bawaan 24 jam, lebih pendek untuk kasus mendesak.
3. **Dikonfirmasi.** BK menyetujui kesepakatan kerahasiaan, lalu menekan Konfirmasi. Persetujuan dan waktunya tercatat di log audit.
4. **Ditangani.** BK mengisi penilaian awal, berkonsultasi lewat chat, mencatat tindakan, dan dapat mengajak tatap muka.
5. **Selesai atau lanjut.** Kasus hanya ditutup dengan alasan tertulis **dan** konfirmasi korban.
6. **Eskalasi.** Jika tenggat terlewat, kondisi memburuk, atau BK menandai kasus berat, status menjadi *Dieskalasi* dan kasus masuk antrean Satgas dengan ringkasan, tanpa alamat rumah.

```mermaid
sequenceDiagram
    autonumber
    actor S as Siswa
    participant A as Teman Bibo
    actor BK as Guru BK
    participant C as Cron Tenggat
    actor SG as Satgas PPKSP

    S->>A: Kirim laporan (anonim)
    A-->>S: Kode laporan BIBO-7K2Q
    A->>BK: Laporan baru · tenggat 24 jam
    Note over BK: Laporan belum dibuka...
    C->>A: Periksa tenggat berkala
    A->>A: Lewat tenggat → status Dieskalasi
    A->>SG: Ringkasan kasus (tanpa alamat)
    A-->>S: Status berubah: Dieskalasi
    Note over A: Semua langkah masuk log audit tambah-saja
```

### Peran dan hak akses

| Data / aksi | 🧒 Siswa | 👩‍🏫 Guru BK | 🛡️ Satgas | 🗂️ Admin |
| --- | :---: | :---: | :---: | :---: |
| Buat laporan | ✅ | ❌ | ❌ | ❌ |
| Lihat laporan sendiri | ✅ | ❌ | ❌ | ❌ |
| Lihat laporan dengan nama yang ditujukan kepadanya | ❌ | ✅ setelah setuju kerahasiaan | hanya setelah eskalasi | ❌ |
| Lihat identitas pelapor anonim | ❌ | ❌ | ❌ | ❌ |
| Chat konseling | ✅ | ✅ | bila ditugaskan | ❌ |
| Lihat check-in siswa | milik sendiri | bila siswa mengizinkan | ringkasan kasus eskalasi | ❌ |
| Ubah status penanganan | ❌ | ✅ | ✅ | ❌ |
| Lihat log audit | ❌ | laporannya sendiri | kasus yang ditugaskan | semua |
| Dashboard statistik | ❌ | sekolahnya | ✅ | ✅ |

---

## 🛡️ Privasi dan Keamanan

Data yang dikelola menyangkut **anak** dan **kondisi mental**, jadi keamanan dan privasi adalah syarat utama, bukan tambahan.

<table>
<tr>
<td width="50%" valign="top">

**🔒 Keamanan**
- Kata sandi di-hash, sesi aman, HTTPS di seluruh halaman
- Otorisasi diperiksa **di server** untuk setiap permintaan
- Lampiran di penyimpanan privat, diakses lewat **tautan bertanda tangan berumur pendek**
- Metadata gambar (EXIF) dihapus saat unggah
- *Rate limit* pada login, pembuatan laporan, dan pesan
- **Log audit tambah-saja**: siapa, aksi, objek, waktu

</td>
<td width="50%" valign="top">

**🧸 Privasi data anak**
- **Minimisasi data**: tanpa alamat rumah, nomor telepon wajib, atau data orang tua
- Laporan anonim **tidak menyimpan** hubungan ke identitas pelapor yang bisa dibaca BK atau Satgas
- Check-in hanya dibagikan ke BK **dengan izin siswa**
- Data demo memakai **data dummy**
- Kata “diagnosis” tidak dipakai; check-in disebut “tanda perlu perhatian”

</td>
</tr>
</table>

> [!WARNING]
> Penggunaan data nyata di produksi memerlukan kajian hukum (UU PDP, perlindungan anak) dan kerja sama resmi dengan sekolah atau dinas.

---

## 🏗️ Arsitektur dan Teknologi

Satu aplikasi Next.js dalam satu monorepo menangani tampilan, aturan bisnis, dan login. Data disimpan di PostgreSQL (Supabase), dan cron memicu eskalasi kasus yang terlambat.

```mermaid
flowchart LR
    subgraph Pengguna
      S[🧒 Siswa]
      BK[👩‍🏫 Guru BK]
      SG[🛡️ Satgas]
      AD[🗂️ Admin]
    end

    subgraph App["Next.js App Router (satu monorepo)"]
      UI[Halaman & komponen<br/>React 19 + Tailwind 4]
      SRV[Server Actions / Route Handlers<br/>otorisasi · tenggat · audit]
      AUTH[Better Auth<br/>peran di database]
    end

    DB[(Supabase PostgreSQL)]
    ST[(Penyimpanan privat<br/>tautan bertanda tangan)]
    CRON[⏱️ pg_cron Supabase<br/>cek tenggat tiap menit]

    S & BK & SG & AD --> UI
    UI --> SRV
    SRV --> AUTH
    SRV --> DB
    SRV --> ST
    CRON -->|eskalasi kasus lewat tenggat| DB
```

**Kenapa pg_cron?** Cron bawaan hosting gratis biasanya tidak bisa berjalan setiap menit, padahal eskalasi harus tepat waktu. Pemeriksaan tenggat dijalankan **di database** setiap menit, dan server **memeriksa ulang** tenggat setiap kali halaman kasus dibuka sebagai cadangan. Proses ini aman dijalankan berulang: kasus yang sama tidak akan dieskalasi dua kali.

| Lapisan | Pilihan | Status |
| --- | --- | :---: |
| Framework | **Next.js 16** (App Router, Turbopack) + **TypeScript 5** | ✅ dipakai |
| UI | **React 19**, **Tailwind CSS 4**, CSS kustom, ikon **lucide-react** | ✅ dipakai |
| Tipografi | **Plus Jakarta Sans** via `next/font` | ✅ dipakai |
| Animasi scroll | Mesin **scroll-craft** (vanilla JS) + timeline CSS | ✅ dipakai |
| Ilustrasi & maskot | SVG buatan tangan + filter `feTurbulence` / `feDisplacementMap` | ✅ dipakai |
| Login dan peran | **Better Auth** | 🗓️ direncanakan |
| Database | **Supabase** (PostgreSQL) | 🗓️ direncanakan |
| Chat | Polling berkala (P0) → Supabase Realtime (P2) | 🗓️ direncanakan |
| Lampiran | Bucket privat + tautan bertanda tangan | 🗓️ direncanakan |
| Tenggat dan eskalasi | **pg_cron** Supabase + pengecekan saat halaman dibuka | 🗓️ direncanakan |
| Hosting | Vercel + database terkelola | 🗓️ direncanakan |

### Model data

```mermaid
erDiagram
    School ||--o{ User : memiliki
    User ||--o{ Report : "menerima (BK)"
    Report ||--o{ ReportMessage : utas
    ReportMessage ||--o{ Attachment : lampiran
    Report ||--o{ Escalation : riwayat
    Report ||--o{ ConfidentialityAgreement : disetujui
    User ||--o{ CheckIn : mengisi
    User ||--o{ AuditLog : tercatat

    Report {
      string trackingCode "unik, untuk pantau tanpa login"
      string reporterId "kosong jika anonim"
      boolean isAnonymous
      string bkId "penerima terpercaya"
      enum status "RECEIVED..ESCALATED"
      datetime respondBy "tenggat respons"
    }
    AuditLog {
      string actorId
      string action "OPEN_REPORT, CHANGE_STATUS, ..."
      string objectId
      datetime createdAt "tambah-saja"
    }
    CheckIn {
      enum level "SAFE / NEEDS_SUPPORT / URGENT"
      boolean sharedWithBk "izin siswa"
    }
```

Skema lengkap (Prisma) ada di [PRD bagian 8](<PRD — Aplikasi Perlindungan Korban Perundungan Sekolah (Techcomfest 2027).md>).

---

## 🎨 Sistem Desain

### Arah visual

**Buku cerita bergambar di langit senja.** Ilustrasi flat dengan bentuk seperti digunting tangan: warna solid, mata bulat, garis halus putih untuk detail, tepi sedikit bergelombang (filter `#tb-rough`), dan tekstur kertas tipis di seluruh halaman. Halaman berjalan **senja → malam berbintang → menjelang fajar → senja api unggun**, dan setiap section dimulai tepat di warna akhir section sebelumnya.

### Palet warna

<img src="docs/assets/palette.svg" alt="Palet warna Teman Bibo" width="100%" />

- **Satu aksen:** tangerine `#ff8a4c` untuk semua aksi utama.
- **Merah hanya untuk mendesak:** `#c8243a` muncul semata-mata saat eskalasi.
- **Kartu kertas** `#fffaf5` di atas langit malam supaya konten tetap mudah dibaca.
- **Satu keluarga huruf:** Plus Jakarta Sans, berat 500–800.

### Tombol tactile

Setiap elemen yang bisa ditekan punya **“ledge”**, yaitu bayangan solid di bawahnya dalam warna yang lebih gelap, sehingga terasa seperti tombol fisik. Tombol sedikit terangkat saat di-hover dan turun saat ditekan. Semua kelasnya ada di [`app/globals.css`](app/globals.css).

| Kelas | Kegunaan |
| --- | --- |
| `.btn` | Aksi utama (tangerine) |
| `.btn--secondary` | Aksi kedua di atas kartu terang |
| `.btn--dark` | Aksi kedua di atas latar malam |
| `.btn--danger` | Aksi berbahaya / mendesak |
| `.btn--sm` · `.btn--icon` · `.btn--block` | Variasi ukuran |
| `.chip` | Pilihan berbentuk pil (`aria-pressed`) |
| `.segmented` | Kontrol segmen, misalnya **Dengan nama / Anonim** |

```html
<a class="btn" href="/lapor">Cerita ke Bibo</a>
<a class="btn btn--dark" href="/pantau">Pantau laporan</a>
```

### Koreografi scroll

Landing page memakai tujuh **act** dari mesin scroll-craft. Atribut `data-sc-*` mendeklarasikan perilaku, dan mesin menulis progres `--sc-p` (0–1) yang dibaca timeline CSS.

| # | Section | Act | Gerakan khas |
| :---: | --- | --- | --- |
| 1 | `#beranda` Hero | `pin` (2,6 layar) | Dolly kamera parallax 6 lapis, judul terbelah, surat → pesawat kertas, kamera mendongak ke langit |
| 2 | `#diam` Diam | `flow` | Teks masuk bertahap |
| 3 | `#lapor` Diterima | `flow` + `reveal` | Kartu identitas terbuka, nama → kode huruf demi huruf |
| 4 | `#ditangani` Ditangani | `pan` (2,8 layar) | Rel kartu bergeser horizontal |
| 5 | `#tenggat` **Puncak** | `pin` (3,6 layar) | Jam 24 jam menghitung mundur → tiket melompat ke Satgas + cap merah |
| 6 | `#dijaga` Terjaga | `flow` | Kartu malam bertahap |
| 7 | `#mulai` Mulai | `flow` + `reveal` | Tiket kosong di tangan pembaca, api unggun |

### Aksesibilitas

- ♿ **`prefers-reduced-motion`**: semua gerakan dimatikan; yang tersisa hanya fade yang membawa makna. Animasi gajah dan pesawat kertas juga mati.
- 🔠 Kontras teks yang berganti saat scroll diuji **≥ 4,5:1** di desktop dan HP.
- ⌨️ *Skip link* “Langsung ke isi”, fokus terlihat jelas, dan tombol yang memudar tidak bisa difokus (`visibility: hidden`).
- 🔊 Pergantian nama → kode diumumkan lewat `aria-live`; ilustrasi dekoratif diberi `aria-hidden`.
- 👆 Target sentuh minimal 44px, layout mobile disusun ulang, `svh` untuk tinggi layar HP.
- 🪶 Tanpa gambar raster di halaman: seluruh ilustrasi adalah SVG inline.

---

## 🗂️ Struktur Proyek

```text
teman-bibo/
├── app/
│   ├── globals.css          # token warna + sistem tombol tactile
│   ├── icon.svg             # favicon kepala Bibo
│   ├── layout.tsx           # font Plus Jakarta Sans, metadata, lang="id"
│   └── page.tsx             # landing page: 7 act scroll
├── components/
│   ├── brand/
│   │   └── bibo.tsx         # maskot Bibo: pose stand / sit / tell / listen + BiboMark
│   └── landing/
│       ├── bibo-life.tsx    # mata mengikuti mouse, mood senang, gestur acak
│       ├── hero-cinema.tsx  # vektor judul terbelah, kemiringan pointer, warna navbar
│       ├── hero-planes.tsx  # lapisan ilustrasi: langit, gunung, bukit, tanah, teman-teman
│       ├── identity-toggle.tsx  # kartu “Dengan nama / Anonim”
│       ├── peak-clock.tsx   # jam tenggat + fase eskalasi
│       ├── scrollcraft-mount.tsx
│       └── landing.css      # seluruh gaya landing + animasi gajah
├── styles/scrollcraft.css   # gaya dasar mesin scroll-craft
├── public/scrollcraft/      # mesin scroll-craft (vanilla JS)
├── scrollcraft/builds/      # brief desain dan riwayat revisi landing
├── docs/
│   ├── assets/              # banner, maskot animasi, palet (SVG)
│   └── screenshots/         # cuplikan untuk README
└── PRD — Aplikasi Perlindungan Korban Perundungan Sekolah (Techcomfest 2027).md
```

---

## 🚀 Menjalankan Secara Lokal

### Prasyarat

- **Node.js** 20 atau lebih baru
- **npm** (sudah termasuk di Node.js)

### Langkah

```bash
# 1. clone repositori
git clone https://github.com/MuhammadHadistRifannan/Teman-Bibo.git
cd Teman-Bibo

# 2. pasang dependensi
npm install

# 3. jalankan mode pengembangan
npm run dev
```

Buka **http://localhost:3000** di browser.

### Skrip yang tersedia

| Perintah | Fungsi |
| --- | --- |
| `npm run dev` | Server pengembangan dengan hot reload (Turbopack) |
| `npm run build` | Build produksi |
| `npm run start` | Menjalankan hasil build produksi |
| `npm run lint` | Pemeriksaan ESLint |
| `npx tsc --noEmit` | Pemeriksaan tipe TypeScript |

### Variabel lingkungan (tahap berikutnya)

Landing page belum membutuhkan variabel lingkungan. Saat backend dibangun, buat file `.env.local` (sudah di-ignore oleh git):

```bash
# Supabase
DATABASE_URL="postgresql://..."
NEXT_PUBLIC_SUPABASE_URL="https://xxxx.supabase.co"
NEXT_PUBLIC_SUPABASE_ANON_KEY="..."
SUPABASE_SERVICE_ROLE_KEY="..."      # hanya di server

# Better Auth
BETTER_AUTH_SECRET="..."             # string acak panjang
BETTER_AUTH_URL="http://localhost:3000"

# Mode demo untuk juri
DEMO_MODE="true"                     # tampilkan tombol masuk per peran + majukan waktu
```

> [!CAUTION]
> Jangan pernah commit file `.env*` atau kunci `SUPABASE_SERVICE_ROLE_KEY` ke repositori.

---

## 🗺️ Roadmap

### Timeline lomba

| Tanggal | Agenda |
| --- | --- |
| 27 Okt – 17 Des 2026 | Pendaftaran (gelombang I dan II) |
| **18 Des 2026, 23.59 WIB** | **Batas pengumpulan karya** (video demo, tautan web, repositori GitHub) |
| 6 Jan 2027 | Pengumuman 10 finalis (Instagram @techcomfest) |
| 27 Jan 2027 | Presentasi final di Politeknik Negeri Semarang |

### Rencana pengerjaan

Prinsip: **deploy sejak awal**, fitur P0 dulu, dan **submit sehari sebelum batas waktu**.

| Tanggal | Target | Status |
| --- | --- | :---: |
| s.d. 2 Des | PRD, identitas visual, landing page sinematik, maskot interaktif, README | ✅ |
| 2–3 Des | Deploy landing ke hosting, Supabase, skema database, Better Auth dengan 4 peran, seed data dummy | ⏳ |
| 4–7 Des | `/lapor` (anonim / dengan nama, pilih BK, kode laporan), `/pantau` lewat kode, chat konseling | 🗓️ |
| 8–10 Des | Dashboard BK: antrean dengan hitung mundur, kesepakatan kerahasiaan, konfirmasi, tindakan, penutupan kasus, log audit | 🗓️ |
| 11–12 Des | Eskalasi otomatis (pg_cron), panel Satgas, verifikasi admin, **Mode Demo + majukan waktu** | 🗓️ |
| 13 Des | `/statistik` dashboard publik anonim, check-in + banner kasus mendesak | 🗓️ |
| 14–15 Des | Bug bash, uji end-to-end Playwright, Lighthouse mobile ≥ 90, uji di HP asli | 🗓️ |
| 16–17 Des | Rekam dan edit video demo, finalisasi README, **submit** | 🗓️ |
| 18 Des | Cadangan | 🗓️ |

### Checklist kriteria penerimaan

- [x] PRD dan prinsip desain
- [x] Identitas visual: maskot Bibo, palet, tipografi, tombol tactile
- [x] **Landing page** sinematik 7 act, responsif, ramah reduced-motion
- [x] Maskot interaktif (mata mengikuti mouse, ekspresi, gestur)
- [ ] Aplikasi ter-hosting dan bisa diakses publik
- [ ] Siswa membuat laporan anonim, menerima kode, dan memantau status tanpa login identitas
- [ ] BK tidak bisa membuka laporan dengan nama sebelum menyetujui kesepakatan kerahasiaan
- [ ] Setiap pembukaan laporan dan lampiran tercatat di log audit yang tidak bisa dihapus
- [ ] BK tidak bisa menutup kasus tanpa alasan; status Selesai butuh konfirmasi korban
- [ ] Kasus lewat tenggat otomatis menjadi *Dieskalasi* dan muncul di panel Satgas
- [ ] Check-in mendesak memunculkan banner prioritas di halaman BK
- [ ] Dashboard statistik menampilkan angka agregat tanpa identitas
- [ ] Mode Demo: masuk per peran dan majukan waktu
- [ ] Alur inti berjalan lancar di HP tanpa error fatal
- [ ] Video demo (Google Drive, akses viewer) dan semua tautan dikirim lewat website Techcomfest

---

## 🎬 Skenario Video Demo

Video wajib **menjelaskan alur dan fitur utama aplikasi** secara jelas, runtut, dan informatif. Target durasi 3–4 menit, direkam langsung dari aplikasi yang sudah di-hosting:

| # | Adegan | Durasi |
| :---: | --- | :---: |
| 1 | Masalah: korban takut melapor, laporan sering tidak ditindaklanjuti | 15 dtk |
| 2 | Siswa membuat laporan anonim, menerima kode laporan | 30 dtk |
| 3 | Siswa membuat laporan dengan nama dan memilih BK; BK menyetujui kesepakatan kerahasiaan | 30 dtk |
| 4 | BK mengonfirmasi, berkonsultasi lewat chat, mengirim lampiran | 45 dtk |
| 5 | Check-in status mendesak: banner prioritas muncul di halaman BK | 30 dtk |
| 6 | Kasus lain terlambat: eskalasi otomatis ke Satgas | 45 dtk |
| 7 | Log audit dan dashboard statistik anonim | 30 dtk |
| 8 | Penutup: dampak dan rencana pengembangan | 15 dtk |

---

## 🏆 Kesesuaian dengan Kriteria Penilaian

Pemetaan ke kriteria resmi **Babak Penyisihan**:

| Kriteria | Bobot | Indikator penilaian | Bukti di Teman Bibo |
| --- | :---: | --- | --- |
| **Kesesuaian Tema & Solusi** | 25% | Kejelasan relevansi dengan salah satu sub-tema | Sub-Tema 1: transparansi (statistik publik), akuntabilitas (log audit, kesepakatan kerahasiaan), efisiensi (tenggat + eskalasi otomatis). Lihat [Tema dan sub-tema](#tema-dan-sub-tema). |
| | | Kejelasan masalah dan dampak solusi | Masalah berbasis rujukan (P2G, studi Budi Luhur) dan [dampak terukur](#dampak-yang-ditawarkan) untuk lima kelompok pengguna |
| **Fungsionalitas & Kinerja Web** | 30% | Akses lancar lewat tautan hosting | Deploy sejak awal pengerjaan; [Mode Demo](#-coba-sebagai-juri) supaya juri bisa menguji tanpa mendaftar |
| | | Fitur utama berfungsi tanpa bug/error fatal | Uji end-to-end Playwright untuk alur lapor → BK → eskalasi → pantau; halaman error dan state kosong yang ramah |
| | | Kecepatan pemuatan dan responsivitas | Ilustrasi 100% SVG inline tanpa gambar raster, font dioptimalkan `next/font`, layout mobile disusun ulang, target Lighthouse mobile ≥ 90 |
| **Desain UI/UX & Estetika Visual** | 25% | Kemudahan navigasi dan kenyamanan antarmuka | Satu aksi utama per layar, bahasa yang tidak menghakimi, tombol bantuan darurat selalu terlihat |
| | | Konsistensi tata letak, warna, tipografi (*Best Visual*) | [Sistem desain](#-sistem-desain): satu palet senja, satu aksen, satu keluarga huruf, tombol tactile, maskot orisinal yang hidup |
| **Kelengkapan & Kualitas Video Demo** | 20% | Video jelas, runtut, informatif | [Skenario 8 adegan](#-skenario-video-demo) mengikuti alur status laporan |
| | | Konsep produk mudah dipahami | Satu kalimat inti: *laporanmu sampai, dan ditindaklanjuti*, ditunjukkan langsung lewat eskalasi otomatis |

### Metrik keberhasilan

| Metrik | Target |
| --- | --- |
| Waktu konfirmasi BK | ≤ 24 jam |
| Kasus lewat tenggat yang tereskalasi otomatis | 100% |
| Akses laporan yang tercatat di log | 100% |
| Kasus mendesak di urutan teratas antrean BK | 100% |
| Bug fatal pada alur inti | 0 |

---

## ✅ Kepatuhan Ketentuan Lomba

| Ketentuan | Pemenuhan |
| --- | --- |
| **Orisinalitas** | Karya orisinal tim, belum pernah dipublikasikan atau diikutsertakan di perlombaan lain |
| **Kesesuaian tema** | Sub-Tema 1: Smart Governance & Public Service (SDG 16) |
| **Teknologi** | Next.js, React, dan Tailwind CSS. **Tanpa website builder** (Wix, WordPress, dan sejenisnya) |
| **Tanpa template** | Seluruh antarmuka, ilustrasi, dan maskot dirancang dan ditulis sendiri. scroll-craft dipakai sebagai mesin animasi scroll (pustaka JavaScript), bukan template tampilan |
| **Aset** | Maskot Bibo, ilustrasi, ikon aplikasi, dan banner dibuat sendiri dalam SVG. Ikon antarmuka dari Lucide (lisensi ISC) dan huruf Plus Jakarta Sans (SIL Open Font License) |
| **Konten** | Tanpa unsur SARA, pornografi, atau promosi. Tidak ada merek dagang pihak lain di dalam aplikasi |
| **Hukum** | Tidak menyimpan alamat rumah, tidak memublikasikan identitas anak, tidak ada posting otomatis ke media sosial. Data demo adalah data dummy |
| **Monorepo** | Antarmuka dan server ada dalam satu aplikasi Next.js di satu repositori |

---

## 🤖 Penggunaan AI dan Tanggung Jawab

Sesuai ketentuan lomba, AI boleh digunakan dalam pembuatan web application. Tim Teman Bibo:

- menggunakan asisten AI sebagai **alat bantu** penulisan kode dan dokumentasi, sementara keputusan produk, desain, dan arah visual ditentukan tim;
- **bertanggung jawab penuh atas keamanan data pengguna**: otorisasi di server, minimisasi data anak, log audit, dan penyimpanan privat;
- **memahami dan mampu menjelaskan** setiap bagian kode, serta siap menunjukkan dan mempertanggungjawabkan kode sumber saat verifikasi dan presentasi final.

---

## 📚 Referensi

- [Kemendikbudristek: tiga dosa besar dan Permendikbudristek 46/2023 (detik.com)](https://www.detik.com/edu/edutainment/d-7017200/kemendikbudristek-bongkar-jumlah-kasus-tiga-dosa-besar-di-satuan-pendidikan)
- [P2G: Permendikbudristek 46/2023 dinilai formalitas (Medcom)](https://www.medcom.id/pendidikan/news-pendidikan/4baOX62K-permendikbudristek-46-2023-tak-mampu-bendung-kekerasan-di-sekolah-p2g-hanya-formalitas)
- [Inovasi mobile application pelaporan bullying (Universitas Budi Luhur)](https://dirdosen.budiluhur.ac.id/0314049302/2025-2026%20Gasal/Bidang%20C/2025-1%2003%20Laporan%20Akhir%20PkM.pdf)
- [Rulebook Web Application Techcomfest 2027](https://techcomfest.ukmpcc.org/competition/web-application)

---

## 💜 Kredit

- Dibuat oleh **[Muhammad Hadist Rifannan](https://github.com/MuhammadHadistRifannan)** untuk **Techcomfest 2027**.
- Mesin animasi scroll: **[scroll-craft](https://github.com/nateherkai/scroll-craft)**.
- Ikon: **[Lucide](https://lucide.dev)**. Huruf: **[Plus Jakarta Sans](https://fonts.google.com/specimen/Plus+Jakarta+Sans)**.
- Maskot Bibo dan seluruh ilustrasi adalah karya orisinal proyek ini.

<div align="center">
<br />
<img src="docs/assets/bibo.svg" alt="" width="120" />
<br />
<b>Kamu nggak sendirian.</b><br />
<sub>Kalau kamu atau temanmu sedang dalam bahaya, hubungi <b>SAPA 129</b> atau <b>112</b> sekarang.</sub>
</div>
