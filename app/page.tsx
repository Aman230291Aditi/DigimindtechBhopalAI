import HeroSlider from "./components/HeroSlider";
import SolutionSection from "./solutions/SolutionSection";
import { AISolution } from "./aiSolution/AISolution";
import KeyStatics from "./keystatics/KeyStatics";
import WorkTogether from "./components/WorkTogether";
import VisionPage from "./components/VisionPage";
// import { Testimonials } from "./components/Testimonials";
import NewsAndEvents from "./components/NewsAndEvents";
import TrustedSection from "./components/TrustedSection";
import ScrollHorizontal from "./components/ScrollHorizontal";
import IndustriesMarquee from "./components/IndustriesMarquee/IndustriesMarquee";
import Business from "./components/About/Business";
import ScrollRevealParagraph from "./components/About/ScrollRevealParagraph";
import HoverCanvas from "./hook/HoverCanvas";
// import Banner from "./components/Banner";
// import SplashCursor from "./components/SpalshColor";
export default function Home() {
  return (
    <div className="h-full">
      {/* <GlobeFlights/> */}
      <main>
  
        <HeroSlider />
        <AISolution />
        <SolutionSection />
        <ScrollHorizontal />  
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
     
        {/* <SplashCursor/> */}
        <VisionPage /> 
        <NewsAndEvents />
        {/* <Testimonials /> */}
        <TrustedSection />
        <WorkTogether />
        {/* <Banner/> */}
      </main>
    </div>
  );
}
