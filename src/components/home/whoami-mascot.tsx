"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { DotLottieReact } from "@lottiefiles/dotlottie-react";

export function WhoamiMascot() {
  const pathname = usePathname();

  if (pathname !== "/") {
    return null;
  }

  return (
    <Link
      href="/about"
      aria-label="Open the WhoAmI about page"
      className="group fixed bottom-8 right-8 z-50 hidden lg:block"
    >
      <span className="pointer-events-none absolute bottom-full right-1 handwritten mb-1 whitespace-nowrap opacity-0 transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100">
        whoami?
      </span>

      <span className="flex size-20 items-center justify-center p-1">
        <DotLottieReact
          src="/lottie/whoami-owl.lottie"
          autoplay
          className="size-full"
        />
      </span>
    </Link>
  );
}
