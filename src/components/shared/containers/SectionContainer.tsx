"use client";

import { trim } from "@/utils/general";
import { ForwardedRef, forwardRef, HTMLAttributes, ReactNode } from "react";

const SectionContainer = forwardRef(
  (
    {
      children,
      className = "",
      ...attributes
    }: Readonly<{
      children: ReactNode;
      className?: string;
    }> &
      HTMLAttributes<HTMLElement>,
    ref: ForwardedRef<HTMLElement>
  ) => (
    <section
      ref={ref}
      className={trim(`
        mx-auto
        w-full
        max-w-[1920px]
      ${className}`)}
      {...attributes}
    >
      {children}
    </section>
  )
);

SectionContainer.displayName = "SectionContainer";

export default SectionContainer;
