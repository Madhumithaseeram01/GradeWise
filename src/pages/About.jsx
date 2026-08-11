import AboutHero from "../components/about/AboutHero";
import OurStory from "../components/about/OurStory";
import MissionVision from "../components/about/MissionVision";
import WhyGradewise from "../components/about/WhyGradewise";
import FeaturesTimeline from "../components/about/FeaturesTimeline";
import CallToAction from "../components/about/CallToAction";

const About = () => {
  return (
    <div className="max-w-7xl mx-auto px-6 py-16">

      <AboutHero />

      <OurStory />

      <MissionVision />

      <WhyGradewise />

      <FeaturesTimeline />

      <CallToAction />

    </div>
  );
};

export default About;