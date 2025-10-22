"use client";

import ButtonStyled from "@/components/shared/ButtonStyled";
import { trim } from "@/utils/general";
import Image, { StaticImageData } from "next/image";

const Card = ({
  icons,
  imageSrc,
  title,
  btnTitle,
  sizes,
}: {
  btnTitle: string;
  title: string;
  imageSrc: StaticImageData | string;
  icons: { src: StaticImageData | string; alt: string }[];
  sizes: string[];
}) => (
  <div
    className={trim(`
      flex
      flex-col
      gap-2
      p-1
      pb-2
      bg-[#D9D9D90D]
      rounded-2xl
      w-full
      md:max-w-[280px]`)}
  >
    <Image
      src={imageSrc}
      alt={title}
      className={trim(`
        w-full
        md:max-w-[280px]
        h-auto
        object-contain
        rounded-2xl`)}
    />

    <div
      className={trim(`
        flex
        flex-col
        gap-1
        px-2
        h-full
        justify-between`)}
    >
      <h3
        className={trim(`
          font-thin
           text-xl
           mb-1`)}
      >
        {title}
      </h3>

      {icons.length > 0 && (
        <div
          className={trim(`
              flex
              gap-1
              items-center
              w-full`)}
        >
          {icons.map((icon) => (
            <Image
              key={icon.alt}
              src={icon.src}
              alt={icon.alt}
              width={40}
              className="w-28 object-contain"
            />
          ))}
        </div>
      )}

      <div
        className={trim(`
          flex
          gap-1
          items-center
          justify-between`)}
      >
        <div className="flex gap-1 items-center">
          {sizes.length > 0 &&
            sizes.map((size, i) => (
              <span
                key={size}
                className={trim(`
                  text-sm
                  p-1
                  rounded-md
                ${
                  i % 2 === 0 && i !== 0 ? "bg-[#D9D9D991]" : "bg-[#D9D9D91A]"
                }`)}
              >
                {size}
              </span>
            ))}
        </div>

        <ButtonStyled
          className={trim(`
            place-self-end
            self-end
            bg-[#ADC4BF]
            text-[#0B0B0B]!
            px-6
            text-lg
            rounded-lg!`)}
          title={btnTitle}
        />
      </div>
    </div>
  </div>
);

export default Card;
