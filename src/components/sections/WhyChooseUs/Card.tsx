"use client";

import { trim } from "@/utils/general";
import Image, { StaticImageData } from "next/image";
import { useState } from "react";

const Card = ({
  icon,
  title,
  description,
  initShow = false,
}: {
  icon: StaticImageData;
  title: string;
  description: string;
  initShow?: boolean;
}) => {
  // static no need to set it
  const [showDetails] = useState(initShow);

  return (
    <div
      className={trim(`
        relative
        bg-[#17171794]
        flex
        flex-col
        justify-center
        items-center
        py-2
        rounded-t-lg
        ${showDetails ? "rounded-b-none" : "rounded-b-lg"}
        max-w-sm
        w-60`)}
    >
      <div
        className={trim(`
        flex
        items-center
        justify-center
        gap-4
        px-4`)}
      >
        <Image src={icon} alt={title} width={48} height={48} />

        <h3
          className={trim(`
            text-lg
            font-light
            flex-1`)}
        >
          {title}
        </h3>
      </div>
      <div className="w-full relative z-1 h-0">
        {showDetails && (
          <div
            className={trim(`
              absolute
              w-full
              flex
              justify-center
              bg-[#17171794]
              px-2
              pb-2
              mt-2
              rounded-b-lg`)}
          >
            <p
              className={trim(`
                w-full
                rounded-lg
                bg-paper
                p-4
                font-light
                text-lg`)}
            >
              {description}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Card;
