"use client";

import SectionContainer from "@/components/shared/containers/SectionContainer";
import { useScroll, useTransform, motion } from "motion/react";
import { useRef } from "react";
import en from "@/locales/en";
import Card from "./Card";
import { trim } from "@/utils/general";
import shieldSrc from "@/assets/images/icons/shield.png";
import pinCarSrc from "@/assets/images/icons/pinCar.png";
import stockDownSrc from "@/assets/images/icons/stockDown.png";
import headsetSrc from "@/assets/images/icons/headset.png";
import curvedWheel from "@/assets/images/curvedWheel.png";
import Image from "next/image";

const { whyChooseUs } = en.pages.home.sections;

const cards = [
  {
    icon: shieldSrc,
    title: whyChooseUs.items.one.title,
    description: whyChooseUs.items.one.description,
  },
  {
    icon: pinCarSrc,
    title: whyChooseUs.items.two.title,
    description: whyChooseUs.items.two.description,
  },
  {
    icon: headsetSrc,
    title: whyChooseUs.items.three.title,
    description: whyChooseUs.items.three.description,
  },
  {
    icon: stockDownSrc,
    title: whyChooseUs.items.four.title,
    description: whyChooseUs.items.four.description,
  },
];

const WhyChooseUs = () => {
  const targetRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start 60%", "end 100%"],
  });

  const opacity = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <SectionContainer ref={targetRef} className="relative mt-10 min-h-[80vh]">
      <h1
        className={trim(`
          text-3xl
          font-semibold
          text-center
          mb-8`)}
      >
        {whyChooseUs.title}
      </h1>

      <div
        className={trim(`
          flex
          items-center
          justify-center
          w-full
          gap-4`)}
      >
        {cards.map((card, i) => (
          <Card key={i} {...card} initShow={i === 1} />
        ))}
      </div>

      <motion.div
        className={trim(`
          absolute
          bottom-0
          right-0
          -z-4
          w-1/4
          overflow-hidden`)}
        style={{ opacity }}
      >
        <Image
          src={curvedWheel}
          width={1000}
          alt="Curved Wheel"
          className="w-full object-cover"
        />
      </motion.div>
    </SectionContainer>
  );
};

export default WhyChooseUs;
