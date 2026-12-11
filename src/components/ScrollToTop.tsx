"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/** Reset scroll to top on client route changes unless a hash target is present. */
export default function ScrollToTop() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.location.hash) return;
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    const id = requestAnimationFrame(() => {
      if (!window.location.hash) {
        window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      }
    });
    return () => cancelAnimationFrame(id);
  }, [pathname]);

  return null;
}
