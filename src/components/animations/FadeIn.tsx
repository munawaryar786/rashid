"use client";

import { motion } from "framer-motion";
import type { ComponentPropsWithoutRef, ElementType, ReactNode } from "react";
import { fadeUpVariants, viewportOnce } from "@/components/animations/variants";
import { cn } from "@/lib/utils";

type FadeInProps<T extends ElementType = "div"> = {
  as?: T;
  children: ReactNode;
  className?: string;
  delay?: number;
} & Omit<ComponentPropsWithoutRef<T>, "as" | "children" | "className">;

export function FadeIn<T extends ElementType = "div">({
  as,
  children,
  className,
  delay = 0,
  ...props
}: FadeInProps<T>) {
  const Component = motion(as || "div");

  return (
    <Component
      className={cn(className)}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      variants={{
        ...fadeUpVariants,
        visible: {
          ...fadeUpVariants.visible,
          transition: { duration: 0.65, delay, ease: "easeOut" },
        },
      }}
      {...props}
    >
      {children}
    </Component>
  );
}
