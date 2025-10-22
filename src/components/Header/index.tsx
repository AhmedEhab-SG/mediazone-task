"use client";

import { trim } from "@/utils/general";
import Nav from "./Nav";
import { motion, useScroll, useTransform } from "framer-motion"; // Import motion and hooks

const Header = () => {
  const { scrollYProgress } = useScroll();

  const scrollRange = [0.75, 0.8];

  const xTransformRange = ["0%", "-40%"];

  const x = useTransform(scrollYProgress, scrollRange, xTransformRange);

  return (
    <motion.header
      style={{ x }}
      className={trim(`
        fixed
        flex
        items-center
        justify-center
        w-full
        top-0
        left-0
        z-10
        p-6
        backdrop-blur-xs
        animate-appear-slide-down 
        // NOTE: The 'justify-center' keeps the initial center position. 
        // The 'x' motion value then overrides this for the move.
      `)}
    >
      <Nav />
    </motion.header>
  );
};

export default Header;
