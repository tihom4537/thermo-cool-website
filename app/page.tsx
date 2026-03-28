import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Problem from "@/components/Problem";
import ProductGallery from "@/components/ProductGallery";
import Comparison from "@/components/Comparison";
import Process from "@/components/Process";
import Market from "@/components/Market";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0E2A47]">
      <Navbar />
      <Hero />
      <About />
      <Problem />
      <ProductGallery />
      <Comparison />
      <Process />
      <Market />
      <Contact />
      <Footer />
    </main>
  );
}
