"use client";

import About from "@/components/sections/About";
import Hero from "@/components/sections/Hero";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import PageContainer from "@/components/shared/containers/PageContainer";
import Logo from "@/components/shared/Logo";
import { useScroll, useTransform, motion, useSpring } from "motion/react";
import { useRef } from "react";

export default function Home() {
  const targetRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start start", "end end"],
  });

  const yScroll = useTransform(
    scrollYProgress,
    [0, 0.3, 0.5, 0.65, 0.75, 0.85, 1],
    ["50px", "-10px", "-40px", "-260px", "-500px", "-1000px", "-1000px"]
  );

  const y = useSpring(yScroll, { stiffness: 80, damping: 20 });

  const xScroll = useTransform(
    scrollYProgress,
    [0, 0.3, 0.5, 0.65, 0.75, 0.85, 1],
    ["0px", "0px", "400px", "520px", "620px", "670px", "670px"]
  );

  const widthScroll = useTransform(
    scrollYProgress,
    [0, 0.3, 0.5, 0.65, 0.75, 0.85, 1],
    ["500px", "500px", "500px", "500px", "300px", "200px", "200px"]
  );

  return (
    <PageContainer
      ref={targetRef}
      addHeaderPadding={false}
      className="relative"
    >
      <Hero />

      <About />

      <WhyChooseUs />

      <motion.div
        className="fixed bottom-0 left-0 z-10"
        style={{ y, x: xScroll, width: widthScroll, margin: "0 auto" }}
        initial={{ opacity: 0, y: "100%" }}
        animate={{ opacity: 1, y: "50%" }}
        transition={{ duration: 1.2, ease: "easeOut" }}
      >
        <Logo className="w-full" />
      </motion.div>
    </PageContainer>
  );
}
