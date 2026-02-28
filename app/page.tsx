import TopBar from "@/components/TopBar";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import SearchBox from "../components/SearchBox";
import Footer from "../components/Footer";
import OffersSection from "@/components/OffersSection";
import AmenitiesSection from "@/components/AmenitiesSection";
import FeaturesSection from "@/components/FeaturesSection";

export default function Home() {
  return (
    <>
      <TopBar />
      <Navbar />
<Hero>
        <SearchBox />
      </Hero>
      <OffersSection />
            <AmenitiesSection />
            <FeaturesSection />

      <Footer />
    </>
  );
}