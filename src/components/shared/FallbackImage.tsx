"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";
import { LogoBadge } from "@/components/shared/LogoBadge";
import { cn } from "@/lib/utils";

type FallbackImageProps = ImageProps & {
  fallbackTitle?: string;
  wrapperClassName?: string;
};

export function FallbackImage({ alt, className, fallbackTitle, wrapperClassName, ...props }: FallbackImageProps) {
  const [failed, setFailed] = useState(false);

  return (
    <div className={cn("relative h-full w-full overflow-hidden bg-[#F8FAFC]", wrapperClassName)}>
      {!failed ? (
        <Image
          alt={alt}
          className={cn("h-full w-full object-cover", className)}
          onError={() => setFailed(true)}
          {...props}
        />
      ) : (
        <div className="flex h-full min-h-[220px] w-full flex-col items-center justify-center bg-[linear-gradient(135deg,#006B3F_0%,#0f8a58_55%,#FACC15_180%)] p-6 text-center text-white">
          <LogoBadge size="lg" />
          {fallbackTitle && <p className="mt-4 text-sm font-bold">{fallbackTitle}</p>}
        </div>
      )}
    </div>
  );
}

