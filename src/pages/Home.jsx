import Hero from "../components/home/Hero";
import WhyChoose from "../components/home/WhyChoose";
import StatsSection from "../components/home/StatsSection";
import HowItWorks from "../components/home/HowItWorks";
import FeatureHighlights from "../components/home/FeatureHighlights";
import FAQ from "../components/home/FAQ";
const Home = () => {
  return (
    <>
      <Hero />

      <StatsSection />

      <WhyChoose />

      <HowItWorks />

      <FeatureHighlights />

      <FAQ />
    </>
  );
};

export default Home;