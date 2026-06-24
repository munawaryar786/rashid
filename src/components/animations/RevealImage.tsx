"use client";

import { motion } from "framer-motion";
import Image, { type ImageProps } from "next/image";
import { revealImageVariants, viewportOnce } from "@/components/animations/variants";
import { cn } from "@/lib/utils";

type RevealImageProps = ImageProps & {
  wrapperClassName?: string;
};

export function RevealImage({ className, wrapperClassName, alt, ...props }: RevealImageProps) {
  return (
    <motion.div
      className={cn("relative overflow-hidden rounded-lg bg-[#F8FAFC]", wrapperClassName)}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      variants={revealImageVariants}
    >
      <Image
        alt={alt}
        className={cn("h-full w-full object-cover transition duration-700 hover:scale-105", className)}
        {...props}
      />
    </motion.div>
  );
}
