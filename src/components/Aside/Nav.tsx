"use client";

import ButtonStyled from "@/components/shared/ButtonStyled";
import { trim } from "@/utils/general";
import en from "@/locales/en";
import { usePathname } from "next/navigation";
import useActivation from "@/hooks/useActivation";

const { nav } = en.layout.aside;

const routes = [
  { title: nav.about, path: "/about" },
  { title: nav.location, path: "/location" },
  { title: nav.contact, path: "/contact" },
];

const Nav = () => {
  const pathname = usePathname();

  const { activationArr } = useActivation(routes.length, 500, {
    initialization: true,
    delay: 1000,
  });

  return (
    <nav
      className={trim(`
        flex
        flex-col
        justify-center
        h-full
        py-2
        gap-0.5
        px-4`)}
    >
      {routes.map(({ title, path }, i) => (
        <ButtonStyled
          key={i}
          title={title}
          className={`
            p-0!
            text-start
            font-normal!
            transition-all
            transform
            duration-1000
            ${activationArr[i].active ? "translate-x-0" : "-translate-x-100"}
            ${pathname === path ? "font-semibold" : ""}`}
        />
      ))}
    </nav>
  );
};

export default Nav;
