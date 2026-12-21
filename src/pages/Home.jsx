import { useEffect } from "react";
import Navbar from "../components/landing/Navbar";
import Hero from "../components/landing/Hero";
import About from "../components/landing/About";
import Support from "../components/landing/Support";
import Footer from "../components/landing/Footer";

const APP_ICON_URL = "/assets/pp-app-logo.png";

export default function Home() {
  useEffect(() => {
    const scrollTo = sessionStorage.getItem("scrollTo");
    const hash = window.location.hash;
    if (!scrollTo && !/^#[A-Za-z][\w-]*$/.test(hash)) return;

    const id = scrollTo || hash.slice(1);
    const timer = setTimeout(() => {
      if (scrollTo) sessionStorage.removeItem("scrollTo");
      else if (window.location.hash !== hash) return;
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }, scrollTo ? 200 : 100);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen bg-[#fafafa] dark:bg-slate-950" style={{ scrollBehavior: "smooth" }}>
      <Navbar />
      <Hero />
      <About appIconUrl={APP_ICON_URL} />
      <Support />
      <Footer />
    </div>
  );
}
