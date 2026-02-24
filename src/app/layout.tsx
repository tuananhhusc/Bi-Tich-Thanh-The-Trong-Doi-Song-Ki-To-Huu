import type { Metadata } from "next";
import { Lora, Inter } from "next/font/google";
import "./globals.css";

const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin", "latin-ext", "vietnamese"],
  display: "swap",
  weight: ["400", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "latin-ext", "vietnamese"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title:
    "Bản Chất Thần Học, Chiều Kích Giáo Hội Học Và Hệ Luận Mục Vụ Của Bí Tích Thánh Thể",
  description:
    "Nghiên cứu chuyên sâu về Bí tích Thánh Thể trong đời sống Ki-tô hữu: nền tảng Kinh Thánh, bản chất tín lý, cấu trúc giáo hội học, thực hành mục vụ và hệ luận xã hội.",
  keywords: [
    "Bí tích Thánh Thể",
    "Eucharist",
    "Thần học",
    "Công giáo",
    "Transubstantiation",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" className={`${lora.variable} ${inter.variable}`}>
      <body>{children}</body>
    </html>
  );
}
