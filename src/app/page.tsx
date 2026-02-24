import TableOfContents from "@/components/TableOfContents";
import HeroSection, { DanNhap } from "@/components/HeroSection";
import Chapter1 from "@/components/Chapter1";
import Chapter2 from "@/components/Chapter2";
import Chapter3 from "@/components/Chapter3";
import Chapter4 from "@/components/Chapter4";
import Chapter5 from "@/components/Chapter5";
import Chapter6 from "@/components/Chapter6";
import Conclusion from "@/components/Conclusion";
import References from "@/components/References";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <TableOfContents />
      <div className="article-content-area">
        <main className="article-container">
          <HeroSection />
          <DanNhap />
          <Chapter1 />
          <Chapter2 />
          <Chapter3 />
          <Chapter4 />
          <Chapter5 />
          <Chapter6 />
          <Conclusion />
          <References />
        </main>
        <Footer />
      </div>
    </>
  );
}
