import HeroSlider from "./components/HeroSlider";
import SolutionSection from "./solutions/SolutionSection";
import { AISolution } from "./aiSolution/AISolution";
import KeyStatics from "./keystatics/KeyStatics";
import WorkTogether from "./components/WorkTogether";
import VisionPage from "./components/VisionPage";
import Solut from "./components/Solut";
import { Testimonials } from "./components/Testimonials";

import NewsAndEvents from "./components/NewsAndEvents";
import TrustedSection from "./components/TrustedSection";

// import ServicesSlider from "./components/ServicesSlider";
import Solutionss from "./solutions/Solutionss";
import ScrollHorizontal from "./components/ScrollHorizontal";
import Clients from "./components/Clients/Clients";
import IndustriesMarquee from "./components/IndustriesMarquee/IndustriesMarquee";
// import Test from "./components/Test";
// import ExpertDetails from "./components/ExpertDetails";
// import PortfolioPage from "./solutions/PortfolioPage";
// import Banner from "./components/Banner";
// import Clients from "./components/Clients";
// import SliderExample from "./components/SliderExample";
// import SolutionSlider from "./components/ServicesSlider";
// import Image from "next/image";
// import ServicesSlider from "./components/ServicesSlider";

// import LiquidChrome from "./components/LiquidChrome";
// import SplashCursor from "./components/SpalshColor";
export default function Home() {
  return (
    <div className="h-full">
      <main>
        <HeroSlider />
        <AISolution />
        <SolutionSection />
        <ScrollHorizontal />

        {/* <Solut/> */}

        {/* <ServicesSlider /> */}
        <KeyStatics />
        <IndustriesMarquee
          items={[
            "E-Governance",
            "Sport and Welfare",
            "Public Safety & Emergency Services",
            "Irrigation and Water Supply",
            "Manufacturing",
            "Construction and Infrastructures",
            "Fintech",
          ]}
        />
        {/* <LiquidChrome/> */}
        {/* <SplashCursor/> */}
        <VisionPage />
        {/* <PortfolioPage /> */}
        {/* <Clients /> */}

        {/* <ExpertDetails/>  Details page of CEO     */}
        {/* <Solutionss /> */}
        <NewsAndEvents />
        {/* <Testimonials /> */}
        <TrustedSection />
        {/* <Clients/> */}
        <WorkTogether />
        {/* <Banner/> */}
      </main>
    </div>
  );
}
