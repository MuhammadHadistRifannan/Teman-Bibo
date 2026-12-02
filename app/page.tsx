import Link from "next/link";
import {
  ArrowRight,
  EyeOff,
  LifeBuoy,
  MessagesSquare,
  Phone,
  Send,
  ShieldAlert,
  UserRound,
} from "lucide-react";

import "@/styles/scrollcraft.css";
import "@/components/landing/landing.css";

import { Bibo, BiboMark } from "@/components/brand/bibo";
import {
  CampfireBand,
  Fireflies,
  FloatingThings,
  GroundPlane,
  HillsPlane,
  MountainPlane,
  PaperPlane,
  RoughDefs,
  SkyPlane,
  Storyteller,
} from "@/components/landing/hero-planes";
import { BiboLife } from "@/components/landing/bibo-life";
import { HeroCinema } from "@/components/landing/hero-cinema";
import { HeroTyper, type HeroMessage } from "@/components/landing/hero-typer";
import { StepArt } from "@/components/landing/step-art";
import { IdentityToggle } from "@/components/landing/identity-toggle";
import { ScrollCraftMount } from "@/components/landing/scrollcraft-mount";
import { PeakClock } from "@/components/landing/peak-clock";

const CTA = "Cerita ke Bibo";

const HERO_MESSAGES: HeroMessage[] = [
  {
    title: "Hei, bagaimana harimu di sekolah?",
    accent: "Semuanya baik-baik saja?",
    body: "Kalau ada yang menyakitimu atau bikin kamu takut, cerita ke Bibo, ya. Nggak perlu pura-pura kuat.",
    cta: "Aku mau cerita 💛",
  },
  {
    title: "Lama menyimpannya sendirian?",
    accent: "Yuk, cerita ke Bibo.",
    body: "Pelan-pelan aja, nggak harus sekaligus. Bibo dengerin, tanpa menghakimi.",
    cta: "Mulai cerita",
  },
];

/** The app's flow, told from the student's side. */
const STEPS = [
  {
    art: "tell",
    tone: "butter",
    title: "Kamu cerita, pelan-pelan aja",
    body: "Tulis yang terjadi, sebisamu. Boleh tanpa nama, dan kamu sendiri yang memilih guru BK yang kamu percaya.",
  },
  {
    art: "deliver",
    tone: "sky",
    title: "Bibo antar ke guru BK pilihanmu",
    body: "Ceritamu langsung sampai. Begitu diterima, jam 24 jam mulai jalan, jadi ceritamu nggak bisa didiamkan.",
  },
  {
    art: "promise",
    tone: "lilac",
    title: "Guru BK janji jaga rahasiamu",
    body: "Sebelum membaca, guru BK wajib janji menjaga rahasia. Janjinya tercatat, dan setiap yang membuka laporanmu juga tercatat.",
  },
  {
    art: "chat",
    tone: "mint",
    title: "Kalian ngobrol, kamu yang atur",
    body: "Ngobrol lewat chat sesuai ritmemu, walaupun kamu anonim. Ketemu langsung? Cuma kalau kamu bilang mau.",
  },
  {
    art: "done",
    tone: "peach",
    title: "Selesai kalau kamu bilang lega",
    body: "Kasus cuma ditutup kalau kamu setuju. Kalau kamu belum merasa beres, ceritamu tetap ditangani.",
  },
] as const;

const GUARDS = [
  {
    title: "Setiap pembukaan laporan tercatat.",
    body: "Log audit hanya bisa ditambah: siapa, melakukan apa, kapan. Tidak ada tombol hapus di aplikasi.",
  },
  {
    title: "Tanpa alamat rumah.",
    body: "Kami tidak menyimpan alamat, nomor telepon wajib, atau data orang tua. Data anak seminimal mungkin.",
  },
  {
    title: "Bukan diagnosis.",
    body: "Check-in hanya menandai siapa yang perlu perhatian lebih dulu. Penilaian tetap oleh guru BK.",
  },
  {
    title: "Angka terbuka, nama tertutup.",
    body: "Statistik publik per sekolah: jumlah laporan, yang tertangani, dan waktu respons. Tanpa identitas siapa pun.",
  },
];

export default function Home() {
  return (
    <div id="landing" className="tb">
      <a className="skip" href="#isi">
        Langsung ke isi
      </a>

      <header className="bar" data-tone="dusk">
        <Link href="/" className="bar__brand" aria-label="Teman Bibo, beranda">
          <BiboMark className="bar__mark" />
          <span>Teman Bibo</span>
        </Link>
        <nav className="bar__nav" aria-label="Utama">
          <a href="#bantuan" className="bar__help">
            <LifeBuoy aria-hidden="true" size={18} strokeWidth={2.2} />
            <span>Bantuan darurat</span>
          </a>
          <Link href="/masuk" className="bar__link">
            Masuk
          </Link>
          <Link href="/lapor" className="btn btn--sm">
            {CTA}
          </Link>
        </nav>
      </header>


      <main id="isi">
        {/* 1 · PROLOGUE: a pinned dolly. Two invitations swap by typing as the
             visitor scrolls (HeroTyper); then Bibo sends the letter off as a
             paper plane and the camera tilts up after it into the night sky.
             Driven by --sc-p in CSS; HeroCinema feeds the pointer. */}
        <section id="beranda" className="hero" data-sc-act="pin" data-sc-span="3.4">
          <div data-sc-stage className="hero__stage">
            <div className="plane plane--sky">
              <SkyPlane />
            </div>
            <div className="plane plane--mountains">
              <MountainPlane />
              <Fireflies />
            </div>
            <div className="plane plane--hills">
              <HillsPlane />
            </div>

            <div className="hero__copy">
              <HeroTyper messages={HERO_MESSAGES} href="/lapor" />
            </div>

            <div className="plane plane--float">
              <FloatingThings />
            </div>

            <p className="hero__beat" data-sc-cue="0.68 1 0.1 0.05">
              Yang terjadi padamu <em>bukan salahmu</em>. Kamu berhak merasa aman, dan Bibo ada <em>di pihakmu</em>.
            </p>

            <div className="plane plane--bibo">
              <div className="bibo-flight">
                <div className="storyteller">
                  <Storyteller />
                </div>
                <Bibo pose="stand" className="bibo--hero" data-look="" />
              </div>
              <div className="letter-flight">
                <PaperPlane />
              </div>
            </div>
            <div className="plane plane--ground">
              <GroundPlane />
            </div>
            <div className="plane plane--near">
              <Fireflies near />
            </div>

          </div>
        </section>
        <HeroCinema />
        <BiboLife />

        {/* 2 · SILENCE: flow + in */}
        <section id="diam" className="silence night sc-section" data-sc-act="flow">
          <div className="sc-wrap silence__grid">
            <h2 className="silence__title" data-sc-in>
              Banyak yang memilih diam.
            </h2>
            <ul className="silence__reasons" data-sc-in data-sc-stagger="80">
              <li>
                <strong>Takut.</strong> Pelakunya masih duduk di kelas yang sama besok pagi.
              </li>
              <li>
                <strong>Malu.</strong> Rasanya lebih mudah pura-pura tidak terjadi apa-apa.
              </li>
              <li>
                <strong>Tidak tahu harus ke mana.</strong> Tidak ada jalur yang terasa aman.
              </li>
            </ul>
            <div className="silence__turn" data-sc-in>
              <p>Dan laporan yang sudah masuk pun belum tentu ada yang menindaklanjuti.</p>
              <p className="silence__src">
                Rujukan:{" "}
                <a href="https://dirdosen.budiluhur.ac.id/0314049302/2025-2026%20Gasal/Bidang%20C/2025-1%2003%20Laporan%20Akhir%20PkM.pdf" rel="noopener" target="_blank">
                  laporan PkM Universitas Budi Luhur
                </a>
                ,{" "}
                <a href="https://www.medcom.id/pendidikan/news-pendidikan/4baOX62K-permendikbudristek-46-2023-tak-mampu-bendung-kekerasan-di-sekolah-p2g-hanya-formalitas" rel="noopener" target="_blank">
                  P2G tentang TPPK yang masih formalitas
                </a>
                .
              </p>
            </div>
          </div>
        </section>

        {/* 3 · DITERIMA: reveal + identity toggle */}
        <section id="lapor" className="received night sc-section" data-sc-act="flow">
          <div className="sc-wrap received__grid">
            <div className="received__copy" data-sc-in data-sc-stagger="70">
              <h2 className="h2">Kamu yang memilih siapa yang tahu.</h2>
              <p className="lede">
                Pilih <strong>anonim</strong>, dan laporanmu hanya membawa kode. Kode itu dipakai untuk memantau status dan membalas
                pesan, tanpa nama dan tanpa login.
              </p>
              <p className="body">
                Pilih <strong>dengan nama</strong>, dan hanya guru BK yang kamu pilih yang bisa membukanya, setelah menyetujui
                kesepakatan kerahasiaan.
              </p>
            </div>
            <figure className="received__card" data-sc-reveal="up" data-sc-reveal-at="0.08 0.34">
              <IdentityToggle />
            </figure>
          </div>
        </section>

        {/* 4 · DITANGANI: pan. The title holds still while the flow of the app
             rolls past as pastel story cards, told from the student's side. */}
        <section id="ditangani" className="handled night" data-sc-act="pan" data-sc-span="3">
          <div data-sc-stage className="handled__stage">
            <header className="handled__head">
              <p className="handled__eyebrow">Cara kerjanya</p>
              <h2 className="handled__title">Begini Bibo menjaga ceritamu</h2>
              <p className="handled__lede">Dari kamu mulai cerita sampai kamu merasa lega. Kamu selalu tahu ceritamu sedang di mana.</p>
            </header>
            <ol className="rail flow" data-sc-pan="0.04">
              {STEPS.map(({ art, tone, title, body }, i) => (
                <li key={title} className={`step step--${tone}`}>
                  <span className="step__n" aria-hidden="true">
                    {i + 1}
                  </span>
                  <h3 className="step__title">{title}</h3>
                  <p className="step__body">{body}</p>
                  <div className="step__art">
                    <StepArt kind={art} />
                  </div>
                </li>
              ))}
              <li className="step step--note">
                <p className="step__title">Tapi… gimana kalau nggak ada yang buka ceritamu?</p>
                <p className="step__body">Tenang. Bibo nggak akan diam saja. Lanjut scroll, ya.</p>
              </li>
            </ol>
          </div>
        </section>

        {/* 5 · DIESKALASI: the peak. Silence p 0 to 0.12 is authored. */}
        <section id="tenggat" className="peak night" data-sc-act="pin" data-sc-span="3.6" data-phase="wait">
          <div data-sc-stage className="peak__stage">
            <div className="peak__clock">
              <span className="peak__sim">Simulasi</span>
              <span className="peak__time" data-tb-clock aria-hidden="true">
                24.00.00
              </span>
              <span className="peak__label">sisa tenggat konfirmasi guru BK</span>
            </div>

            <div className="lanes" role="img" aria-label="Simulasi: laporan menunggu di jalur guru BK, lalu berpindah ke jalur Satgas saat tenggat habis.">
              <div className="lane lane--student">
                <span className="lane__name">
                  <UserRound aria-hidden="true" size={18} /> Kamu
                </span>
                <span className="lane__state">
                  <Send aria-hidden="true" size={16} /> Terkirim
                </span>
              </div>
              <div className="lane lane--bk">
                <span className="lane__name">Guru BK</span>
                <span className="lane__state lane__state--idle">
                  <EyeOff aria-hidden="true" size={16} /> Belum dibuka
                </span>
              </div>
              <div className="lane lane--satgas">
                <span className="lane__name">Satgas PPKSP</span>
                <span className="lane__state lane__state--on">
                  <ShieldAlert aria-hidden="true" size={16} /> Kasus masuk
                </span>
              </div>
              <div className="ticket">
                <span className="ticket__code">BIBO-7K2Q</span>
                <span className="ticket__kind">Perundungan verbal</span>
                <span className="ticket__stamp">Dieskalasi otomatis</span>
              </div>
            </div>

            <div className="peak__copy">
              <p className="peak__line" data-sc-cue="0.12 0.4 0.2 0.16">
                Laporanmu sudah sampai. Guru BK punya 24 jam untuk mengonfirmasi.
              </p>
              <p className="peak__line" data-sc-cue="0.36 0.6 0.16 0.1">
                Laporan belum dibuka. Jamnya terus berjalan.
              </p>
              <div className="peak__line peak__line--turn" data-sc-cue="0.6 1 0.04 0.04">
                <p className="peak__big">Tenggat habis. Kasusnya naik ke Satgas, otomatis.</p>
                <p className="peak__small">
                  Tidak ada yang perlu menekan tombol. Yang memutuskan adalah tenggat, bukan kemauan baik satu orang.
                </p>
                <ol className="peak__log" aria-label="Contoh log audit">
                  <li>
                    <time>00.00.00</time> Sistem · ubah status · Dieskalasi (lewat tenggat)
                  </li>
                  <li>
                    <time>00.00.01</time> Sistem · antrean Satgas · ringkasan kasus tanpa alamat
                  </li>
                </ol>
              </div>
            </div>
          </div>
        </section>

        <PeakClock />

        {/* 6 · TERJAGA: flow + in, asymmetric */}
        <section id="dijaga" className="guarded night sc-section" data-sc-act="flow">
          <div className="sc-wrap guarded__grid">
            <h2 className="h2 guarded__title" data-sc-in>
              Yang dijaga, sejak awal.
            </h2>
            <dl className="guarded__list" data-sc-in data-sc-stagger="70">
              {GUARDS.map((g) => (
                <div key={g.title} className="guarded__item">
                  <dt>{g.title}</dt>
                  <dd>{g.body}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* 7 · SELESAI: the ticket lands in the visitor's hand */}
        <section id="mulai" className="close night" data-sc-act="flow">
          <div className="sc-wrap close__grid">
            <div className="close__lead">
              <Bibo pose="sit" className="bibo--close" title="Bibo memegang tiket laporan kosong" data-look="" />
              <h2 className="close__title">Ceritanya mulai dari kamu.</h2>
            </div>

            <div className="close__reveal" data-sc-reveal="up" data-sc-reveal-at="0.06 0.3">
            <div className="close__ticket paper">
              <div className="close__ticket-head">
                <span>Laporan baru</span>
                <span>Kode dibuat saat kamu mengirim</span>
              </div>
              <p>Kurang dari 3 menit. Anonim atau dengan nama, kamu yang pilih.</p>
              <div className="close__actions">
                <Link href="/lapor" className="btn">
                  {CTA}
                  <ArrowRight aria-hidden="true" size={20} strokeWidth={2.4} />
                </Link>
                <Link href="/pantau" className="btn btn--secondary">
                  Pantau laporan
                </Link>
              </div>
            </div>
            </div>

            <aside id="bantuan" className="help" aria-labelledby="bantuan-judul">
              <h3 id="bantuan-judul">
                <LifeBuoy aria-hidden="true" size={20} strokeWidth={2.2} /> Dalam bahaya sekarang?
              </h3>
              <p>Jangan tunggu laporan. Hubungi langsung:</p>
              <ul>
                <li>
                  <a href="tel:129">
                    <Phone aria-hidden="true" size={16} /> SAPA 129 (KemenPPPA)
                  </a>
                </li>
                <li>
                  <a href="https://wa.me/628111129129" rel="noopener" target="_blank">
                    <MessagesSquare aria-hidden="true" size={16} /> WhatsApp 08111-129-129
                  </a>
                </li>
                <li>
                  <a href="tel:112">
                    <Phone aria-hidden="true" size={16} /> Darurat 112
                  </a>
                </li>
              </ul>
            </aside>
          </div>

          <div className="close__band">
            <CampfireBand />
            <p className="close__band-line">Kamu nggak sendirian.</p>
          </div>

          <footer className="foot">
            <div className="foot__inner sc-wrap">
            <span className="foot__brand">
              <BiboMark className="bar__mark" /> Teman Bibo
            </span>
            <nav aria-label="Tautan bawah">
              <Link href="/statistik">Statistik sekolah</Link>
              <Link href="/pantau">Pantau laporan</Link>
              <Link href="/masuk">Masuk</Link>
            </nav>
            <span className="foot__note">Dibuat untuk Techcomfest 2027. Data di halaman ini adalah simulasi.</span>
            </div>
          </footer>
        </section>
      </main>

      <div className="grain" aria-hidden="true" />
      <RoughDefs />
      <ScrollCraftMount rootId="landing" />
    </div>
  );
}
