"use client";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

export default function GtagPageView() {
  const pathname = usePathname();
  useEffect(() => {
    const id = process.env.NEXT_PUBLIC_GTAG_ID;
    if (!id || typeof window.gtag !== "function") return;
    window.gtag("config", id, { page_path: pathname });
  }, [pathname]);
  return null;
}
