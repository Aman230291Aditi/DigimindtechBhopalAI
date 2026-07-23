// import Image from "next/image";
import AnimatedLogo from "./components/AnimatedLogo";
import Banner from "./components/Banner";
import Clients from "./components/Clients";
import PremiumScrollText from "./components/PremiumScrollText";
import SliderExample from "./components/SliderExample";
import SolutionSlider from "./components/ServicesSlider";
import TextImageReveal from "./components/TextImageReveal";
import HeroSlider from "./components/HeroSlider";
import SolutionSection from "./solutions/SolutionSection";
import { AISolution } from "./aiSolution/AISolution";
import KeyStatics from "./keystatics/KeyStatics";
import WorkTogether from "./components/WorkTogether";
import ScrollHorizontal from "./solutions/Solution";
import ScrollCurveText from "./components/Scrollcurvetext";
import VisionPage from "./components/VisionPage";
// import ServicesSlider from "./components/ServicesSlider";
import { Testimonials } from "./components/Testimonials";
import ExpertDetails from "./components/ExpertDetails";
import NewsAndEvents from "./components/NewsAndEvents";
import TrustedSection from "./components/TrustedSection";
import PortfolioPage from "./solutions/PortfolioPage";
import ServicesSlider from "./components/ServicesSlider";
import Solutionss from "./solutions/Solutionss";
import TeamData from "./components/TeamData";
import LiquidChrome from "./components/LiquidChrome";
import SplashCursor from "./components/SpalshColor";
import FlowField from "./components/FlowField";
export default function Home() {
  return (
    <div className="h-full">
      <main>
        <HeroSlider />
        <AISolution />
        <SolutionSection />
        <ServicesSlider />
        <KeyStatics />
        {/* <LiquidChrome/> */}
        {/* <SplashCursor/> */}
      {/* <FlowField/> */}
      {/* <SplashCursor/> */}
        <VisionPage />
        {/* <PortfolioPage /> */}
        {/* <Clients /> */}
        {/* <ScrollCurveText/> */}

        {/* <PremiumScrollText /> */}

        {/* <ScrollHorizontal/> */}

        {/* <ExpertDetails/> */}
        {/* <TextImageReveal />
        
        <AnimatedLogo /> */}
          <Solutionss />
        <NewsAndEvents />
        <Testimonials />
        <TrustedSection />
        <WorkTogether />
      {/* <Banner/> */}
      </main>
    </div>
  );
}
