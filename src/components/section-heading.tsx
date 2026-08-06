import type { ReactNode } from "react";

type SectionHeadingProps = {
  children: ReactNode;
};

export function SectionHeading({ children }: SectionHeadingProps) {
  return (
    <h2 className="relative mx-auto w-fit text-[40px] font-bold leading-none tracking-[-0.045em] text-[#303030] drop-shadow-[0_3px_2px_rgba(0,0,0,0.3)] after:absolute after:-bottom-2 after:left-1/2 after:h-2 after:w-[calc(100%+18px)] after:-translate-x-1/2 after:bg-[#d5e4ff] after:shadow-[0_2px_3px_rgba(0,0,0,0.25)]">
      {children}
    </h2>
  );
}
