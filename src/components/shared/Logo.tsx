"use client";

import logoSvg from "@/assets/svg/logo.svg";
import { trim } from "@/utils/general";
import Image from "next/image";

const Logo = ({
  className = "",
}: {
  width?: number;
  height?: number;
  className?: string;
}) => {
  return (
    <Image
      className={trim(`
        ${className}`)}
      src={logoSvg}
      alt="Logo"
    />
  );
};

export default Logo;
