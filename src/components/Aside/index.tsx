"use client";

import { trim } from "@/utils/general";
import Nav from "./Nav";

const Aside = () => {
  return (
    <aside
      className={trim(`
        fixed
        top-0
        left-0
        h-full
        p-4
        bg-transparent
        z-10`)}
    >
      <Nav />
    </aside>
  );
};

export default Aside;
