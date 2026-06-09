import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import FeaturedMenu from "@/components/FeaturedMenu";
import Stats from "@/components/Stats";
import About from "@/components/About";
import Reviews from "@/components/Reviews";
import Location from "@/components/Location";
import Footer from "@/components/Footer";
import Gallery from "@/components/Gallery";
import CallToAction from "@/components/CallToAction";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Stats />
      <FeaturedMenu />
      <About/>
      <Gallery/>  
      <Reviews/>
      <Location/>
      <CallToAction/>
      <Footer/>
    </main>
  );
}