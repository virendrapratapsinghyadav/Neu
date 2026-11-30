import { cva } from "class-variance-authority";

export const switchVariants = cva(
  "relative block shrink-0 cursor-pointer rounded-full bg-background shadow-inset transition-colors " +
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2 " +
    "data-[checked]:bg-primary data-[checked]:border-primary border border-highlight " +
    "data-[disabled]:opacity-60 data-[disabled]:cursor-not-allowed" ,
  {
    variants: {
      size: {
        small: "h-[18px] w-8",
        medium: "h-[22px] w-10",
        large: "h-[26px] w-12",
      },
    },
    defaultVariants: {
      size: "medium",
    },
  }
);

export const thumbVariants = cva(
  "absolute left-0 top-1/2 rounded-full bg-background shadow-inset " +
    "-translate-y-1/2 transition-transform duration-300 ease-out border border-highlight",
  {
    variants: {
      size: {
        small: "h-3.5 w-3.5 data-[checked]:translate-x-3.5",
        medium: "h-[18px] w-[18px] data-[checked]:translate-x-[18px]",
        large: "h-[22px] w-[22px] data-[checked]:translate-x-[22px]",
      },
    },
    defaultVariants: {
      size: "medium",
    },
  }
);