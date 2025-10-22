"use client";

import SectionContainer from "@/components/shared/containers/SectionContainer";
import en from "@/locales/en";
import { trim } from "@/utils/general";
import { motion, useScroll, useTransform, useAnimation } from "framer-motion";
import { useEffect, useRef } from "react";

const { hero } = en.pages.home.sections;

const Hero = () => {
  const targetRef = useRef<HTMLDivElement>(null);

  // Scroll progress for the tall section
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start start", "end end"],
  });

  // Animate the orange background filling up
  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  // Move the video stack to the left as we scroll down
  const moveX = useTransform(scrollYProgress, [0, 1], ["0", "-20%"]);

  const controls = useAnimation();

  useEffect(() => {
    const animateSequence = async () => {
      await controls.start((i) => ({
        y: 0,
        x: 0,
        zIndex: 5 - i,
        transition: {
          duration: 2,
          ease: "easeOut",
          delay: 7,
        },
      }));

      await controls.start(() => ({
        x: -250,
        transition: {
          duration: 2,
          ease: "easeIn",
          delay: 1,
        },
      }));
    };

    animateSequence();
  }, [controls]);

  return (
    <SectionContainer ref={targetRef} className="relative h-[400vh]">
      <motion.div
        className={trim(`
            sticky 
            top-0 
            h-screen 
            flex 
            flex-col 
            justify-center 
            text-center
            overflow-hidden`)}
      >
        <motion.div
          className={trim(`
              absolute
              inset-0
              bg-[#E5522A]
              origin-bottom
              z-0`)}
          style={{ scaleY }}
        />

        <div
          className={trim(`
              relative
              z-1 
              flex
              flex-col
              pt-20
              justify-center
              h-full
              gap-16
              px-4`)}
        >
          <motion.div
            className="flex-1 flex gap-5 w-fit ml-32 items-center relative"
            style={{
              x: moveX,
            }}
          >
            <motion.div
              className={trim(`
                flex-1
                flex
                gap-5
                w-fit
                ml-32
                items-center`)}
              animate={{ transform: "translateY(0)" }}
              initial={{ transform: "translateY(100%)" }}
              transition={{ duration: 5, ease: "easeOut" }}
            >
              <motion.div
                className={trim(`
                  absolute
                  top-0
                  left-0
                  w-[280px]
                  h-5/6
                  z-6
                  bg-paper`)}
                animate={{ transform: "translateY(-100%)", display: "none" }}
                initial={{ transform: "translateY(0)", display: "block" }}
                transition={{ duration: 2, ease: "easeOut", delay: 5 }}
              />

              {Array.from({ length: 6 }).map((_, i) => (
                <motion.video
                  key={i}
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-[280px]"
                  custom={i}
                  animate={controls}
                  initial={{ x: -(300 * i) }}
                >
                  <source src="/videos/heroVideo.mp4" type="video/mp4" />
                </motion.video>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            className={trim(`
                flex
                flex-col
                w-full
                px-10
                items-end
                mb-5`)}
            animate={{ transform: "translateY(0)" }}
            initial={{ transform: "translateY(100px)" }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <div className="flex flex-col text-start">
              <p className="text-3xl font-thin">{hero.title}</p>
              <p className="text-3xl font-semibold">{hero.subtitle}</p>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </SectionContainer>
  );
};

export default Hero;
