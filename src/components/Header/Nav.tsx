"use client";

import ButtonStyled from "@/components/shared/ButtonStyled";
import { trim } from "@/utils/general";
import en from "@/locales/en";
import { usePathname } from "next/navigation";

const { nav } = en.layout.header;

const routes = [
  { title: nav.home, path: "/" },
  { title: nav.project, path: "/project" },
];

const Nav = () => {
  const pathname = usePathname();

  return (
    <nav
      className={trim(`
          flex
          justify-between
          items-center
          gap-2
          py-2
          px-4
          rounded-full
          bg-[#1E1E1E]/53`)}
    >
      {routes.map(({ title, path }, i) => (
        <ButtonStyled
          key={i}
          title={title}
          className={`
            ${
              pathname === path
                ? "bg-[#f4f4f4]/24 font-semibold"
                : "hover:bg-[#f4f4f4]/10"
            }`}
        />
      ))}
    </nav>
  );
};

export default Nav;
