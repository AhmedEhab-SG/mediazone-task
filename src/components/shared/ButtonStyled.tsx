"use client";

import { trim } from "@/utils/general";

const ButtonStyled = ({
  title,
  className = "",
}: {
  title: string;
  className?: string;
}) => {
  return (
    <button
      className={trim(`
        py-2
        px-4
        rounded-full
        text-body-lighter
        text-sm
        cursor-pointer
        ${className}`)}
    >
      {title}
    </button>
  );
};

export default ButtonStyled;
