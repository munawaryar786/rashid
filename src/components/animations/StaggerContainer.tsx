"use client";

import { motion } from "framer-motion";
import type { ComponentPropsWithoutRef, ElementType, ReactNode } from "react";
import { staggerContainerVariants, viewportOnce } from "@/components/animations/variants";
import { cn } from "@/lib/utils";

type StaggerContainerProps<T extends ElementType = "div"> = {
  as?: T;
  children: ReactNode;
  className?: string;
  stagger?: number;
} & Omit<ComponentPropsWithoutRef<T>, "as" | "children" | "className">;

export function StaggerContainer<T extends ElementType = "div">({
  as,
  children,
  className,
  stagger = 0.1,
  ...props
}: StaggerContainerProps<T>) {
  const Component = motion(as || "div");

  return (
    <Component
      className={cn(className)}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      variants={{
        ...staggerContainerVariants,
        visible: {
          transition: {
            staggerChildren: stagger,
            delayChildren: 0.08,
          },
        },
      }}
      {...props}
    >
      {children}
    </Component>
  );
}
