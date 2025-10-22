"use client";

import SectionContainer from "@/components/shared/containers/SectionContainer";
import { motion, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import { useRef } from "react";
import tireSrc from "@/assets/images/tire.png";
import { trim } from "@/utils/general";
import en from "@/locales/en";
import ButtonStyled from "@/components/shared/ButtonStyled";
import wheel from "@/assets/images/wheel.png";
import brake from "@/assets/images/brake.png";
import suspensions from "@/assets/images/suspensions.png";

import koni from "@/assets/images/icons/koni.png";
import kyb from "@/assets/images/icons/kyb.png";
import tennecd from "@/assets/images/icons/tennecd.png";
import textar from "@/assets/images/icons/textar.png";
import bosch from "@/assets/images/icons/boshch.png";
import endless from "@/assets/images/icons/endless.png";
import Card from "./Card";

const { about } = en.pages.home.sections;

const cardsInfoArr = [
  {
    title: about.cards.cardOne.title,
    imageSrc: wheel,
    icons: [],
    sizes: ["16", "17", "18", "19", "20"],
  },
  {
    title: about.cards.cardTwo.title,
    imageSrc: suspensions,
    icons: [
      { src: koni, alt: "koni" },
      { src: kyb, alt: "kyb" },
      { src: tennecd, alt: "tennecd" },
    ],
    sizes: [],
  },
  {
    title: about.cards.cardThree.title,
    imageSrc: brake,
    icons: [
      { src: textar, alt: "textar" },
      { src: bosch, alt: "bosch" },
      { src: endless, alt: "endless" },
    ],
    sizes: [],
  },
];

const About = () => {
  const targetRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start start", "end end"],
  });

  const tireWidth = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    ["450px", "300px", "70px"]
  );
  const tireY = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    ["5%", "10rem", "15rem"]
  );
  const tireX = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    ["0", "14rem", "18rem"]
  );
  const containerHight = useTransform(
    scrollYProgress,
    [0, 1],
    ["100vh", "50vh"]
  );
  const buttonColor = useTransform(
    scrollYProgress,
    [0, 1],
    ["#DA3130", "#1A131C"]
  );

  return (
    <SectionContainer ref={targetRef} className="mt-10">
      <div className="relative h-[200vh]">
        <div
          className={trim(`
            sticky
            top-0
            flex
            flex-col
            justify-center
            h-screen`)}
        >
          <motion.div
            className={trim(`
              sticky 
              top-0 
              overflow-hidden 
              flex 
              items-center 
              justify-between 
              px-20`)}
            style={{ height: containerHight }}
          >
            <div
              className={trim(`
                flex
                justify-between
                w-full
                gap-10
                place-self-end
                items-center
                pl-6`)}
            >
              <p
                className={trim(`
                  text-3xl
                  text-body-lighter
                  max-w-4xl
                  leading-relaxed`)}
              >
                {about.contentOne}
                <span className="text-body-lighter/50">{about.contentTwo}</span>
                <span className="text-body-lighter/30">
                  {about.contentThree}
                </span>
              </p>

              <motion.div
                style={{
                  backgroundColor: buttonColor,
                  borderRadius: `calc(infinity * 1px)`,
                }}
              >
                <ButtonStyled
                  title={about.buttonText}
                  className="px-10 py-3 text-lg"
                />
              </motion.div>
            </div>

            <motion.div
              style={{
                width: tireWidth,
                right: tireX,
                top: tireY,
              }}
              className={trim(`
                -z-1
                absolute
                translate-x-[40%] animate-rotate-infinite`)}
            >
              <Image
                src={tireSrc}
                alt="tire"
                width={1500}
                height={1500}
                className="rounded-full object-cover w-full rotate-180"
              />
            </motion.div>
          </motion.div>
        </div>
      </div>

      <div
        className={trim(`
          flex
          justify-center
          w-full
          gap-6
          py-10`)}
      >
        {cardsInfoArr.map((card, i) => (
          <Card key={i} btnTitle={about.cards.shop} {...card} />
        ))}
      </div>
    </SectionContainer>
  );
};

export default About;
