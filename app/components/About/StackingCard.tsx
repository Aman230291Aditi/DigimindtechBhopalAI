"use client";

import { ReactLenis } from "lenis/react";
import { useTransform, motion, useScroll, MotionValue } from "motion/react";
import { useRef, forwardRef } from "react";
import { cn } from "@/lib/utils";
import { ArrowRight } from "lucide-react"; // optional – replace the SVG
import StaggerFromCenter from "./StaggerFromCenterProps";
import SoftBlurIn from "./SoftBlurInProps";

interface ProjectData {
  year: string | number;
  title: string;
  description: string;
  link: string;
  color: string;
  image: string;
}

interface StackinCardProps {
  i: number;
  year: string | number;
  title: string;
  description: string;
  url: string;
  color: string;
  progress: MotionValue<number>;
  range: [number, number];
  targetScale: number;
  image: string;
}

export const StackinCard = ({
  i,
  year,
  title,
  description,
  url,
  color,
  progress,
  range,
  targetScale,
  image,
}: StackinCardProps) => {
  const container = useRef(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start end", "start start"],
  });

  const imageScale = useTransform(scrollYProgress, [0, 1], [2, 1]);
  const scale = useTransform(progress, range, [1, targetScale]);
  console.log(image);
  return (
    <div
      ref={container}
      className="h-screen flex items-center  px-8 lg:px-8 sticky top-0"
    >
      <motion.div
        style={{
          backgroundImage: `url("${image}")`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          scale,
          top: `calc(5vh + ${i * 25}px)`,
        }}
        className="flex flex-col relative -top-[25%] h-[580px] w-full rounded-md pt-12 pr-5 pb-14 pl-[85px] origin-top"
      >
        <div className="flex items-center h-full mt-5 gap-10">
          <div className="w-[40%] relative -top-5 ">
            <h2 className="text-md font-semibold mb-5 tracking-wide">{year}</h2>
            <h4 className="text-2xl font-semibold mb-2 tracking-wide">
              {title}
            </h4>
            <p className="text-sm tracking-wide whitespace-pre-line">
              {description}
            </p>
          </div>

          <div className="relative w-[60%] h-full rounded-lg overflow-hidden">
            <motion.div className="w-full h-full" style={{ scale: imageScale }}>
              <img
                src={url}
                alt="project"
                className="absolute inset-0 w-full h-full object-cover"
              />
            </motion.div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

interface ComponentRootProps {
  projects: ProjectData[];
}

const Component = forwardRef<HTMLElement, ComponentRootProps>(
  ({ projects }, ref) => {
    const container = useRef(null);
    const { scrollYProgress } = useScroll({
      target: container,
      offset: ["start start", "end end"],
    });
    console.log(projects);
    return (
      <div>
        <main ref={container}>
          <>
            <section className="text-white h-[20vh] w-full bg-white grid py-16 px-8 lg:px-8 ">
              <SoftBlurIn className="text-lg lg:text-md font-bold leading-tight py-5 text-primary">
                OUR STORY
              </SoftBlurIn>

              <SoftBlurIn className="2xl:text-5xl text-4xl font-semibold text-primary tracking-tight leading-[120%]">
                The Story Behind Digimind Smart Solutions
              </SoftBlurIn>
            </section>
          </>

          <section className="text-white w-full">
            {projects.map((project, i) => {
              const targetScale = 1 - (projects.length - i) * 0.05;
              return (
                <StackinCard
                  key={`p_${i}`}
                  i={i}
                  url={project.link}
                  image={project.image}
                  year={project.year}
                  title={project.title}
                  color={project.color}
                  description={project.description}
                  progress={scrollYProgress}
                  range={[i * 0.25, 1]}
                  targetScale={targetScale}
                />
              );
            })}
          </section>

          <div className="group bg-[#ffffff] -z-1 relative">
            <div className=" h-40 relative z-10 grid place-content-center text-2xl"></div>
          </div>
        </main>
      </div>
    );
  },
);

Component.displayName = "Component";

export default Component;
