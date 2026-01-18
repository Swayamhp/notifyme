import Image from "next/image";
import Header from "../components/Header";
import Hero from "../components/Hero";
import Features from "../components/Features";
import Highlight from "../components/Highlight";
import Footer from "../components/Footer";

export default function Home() {
  return (
   <>
   {/* <Navbar/> */}
   <Header />
   <Hero />
   <Features/>
   <Highlight/>
   <Footer />
   </>
  );
}
