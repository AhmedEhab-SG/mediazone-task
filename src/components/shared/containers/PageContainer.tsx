"use client";

import { trim } from "@/utils/general";
import {
  forwardRef,
  HTMLAttributes,
  ReactNode,
  useEffect,
  useState,
} from "react";

const PageContainer = forwardRef<
  HTMLElement,
  {
    children: ReactNode;
    className?: string;
    addHeaderPadding?: boolean;
    addFooterPadding?: boolean;
  } & HTMLAttributes<HTMLElement>
>(
  (
    {
      children,
      className = "",
      addHeaderPadding = true,
      addFooterPadding = true,
      ...attributes
    },
    ref // 👈 this is the important missing argument
  ) => {
    const [heights, setHeights] = useState({
      headerHeight: 0,
      footerHeight: 0,
      headerfloat: false,
      footerfloat: false,
    });

    useEffect(() => {
      const header = document.querySelector("header");
      const footer = document.querySelector("footer");

      if (header && addHeaderPadding) {
        const headerStyles = window.getComputedStyle(header);

        if (
          headerStyles.position === "absolute" ||
          headerStyles.position === "fixed"
        ) {
          setHeights((prev) => ({
            ...prev,
            headerfloat: true,
          }));
        }
      }

      if (footer && addFooterPadding) {
        const footerStyles = window.getComputedStyle(footer);

        if (
          footerStyles.position === "absolute" ||
          footerStyles.position === "fixed"
        ) {
          setHeights((prev) => ({
            ...prev,
            footerfloat: true,
          }));
        }
      }

      setHeights((prev) => ({
        ...prev,
        headerHeight: header?.offsetHeight ?? prev.headerHeight,
        footerHeight: footer?.offsetHeight ?? prev.footerHeight,
      }));
    }, [addFooterPadding, addHeaderPadding]);

    return (
      <main
        ref={ref}
        className={trim(`
          ${className}
        `)}
        style={{
          paddingBottom:
            heights.footerfloat && addFooterPadding
              ? heights.footerHeight
              : undefined,
          paddingTop:
            heights.headerfloat && addHeaderPadding
              ? heights.headerHeight
              : undefined,
          minHeight: `calc(100vh - ${
            heights.headerHeight + heights.footerHeight
          }px)`,
        }}
        {...attributes}
      >
        {children}
      </main>
    );
  }
);

PageContainer.displayName = "PageContainer";

export default PageContainer;
