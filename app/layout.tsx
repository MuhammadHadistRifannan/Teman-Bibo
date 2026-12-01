import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Teman Bibo · Laporanmu sampai, dan ditindaklanjuti",
    template: "%s · Teman Bibo",
  },
  description:
    "Lapor perundungan dengan aman ke guru BK yang kamu percaya. Setiap laporan punya tenggat, dan kasus yang dibiarkan otomatis naik ke Satgas.",
};

export const viewport: Viewport = {
  themeColor: "#FFFAF5",
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" className={jakarta.variable}>
      <body>{children}</body>
    </html>
  );
}
