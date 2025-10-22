"use client";

import { HTMLAttributes, ReactNode } from "react";
import { trim } from "@/utils/general";

export default function Layout({
  children,
  className = "",
  ...attributes
}: Readonly<{
  children: ReactNode;
  className?: string;
}> &
  HTMLAttributes<HTMLElement>) {
  return (
    <div
      id="layout"
      className={trim(`
 
        ${className}`)}
      {...attributes}
    >
      {children}
    </div>
  );
}