import Gallery from "../components/Gallery/Gallery";
import Hero from "../components/Hero/Hero";
import ServicesSection from "../components/ServicesSection/ServicesSection";
import About from "../components/About/About";
import Brands from "../components/Brands/Brands";
import Reviews from "../components/Reviews/Reviews";
import ContactSection from "../components/ContactSection/ContactSection";

function Home() {
  return (
    <>
      <Gallery />
      <Hero />
      <ServicesSection />
      <About />
      <Brands />
      <Reviews />
      <ContactSection />
    </>
  );
}

export default Home;