"use client";
import { useEffect } from "react";

// Fires Google Ads / Analytics conversion events on /thank-you.
// Set NEXT_PUBLIC_GTAG_ID and NEXT_PUBLIC_GADS_CONVERSION_ID
// (e.g. "AW-123456789/AbC-D_efG12hIjkL") in your .env to enable.
export default function ConversionPing() {
  useEffect(() => {
    if (typeof window === "undefined" || typeof window.gtag !== "function") return;
    const sendTo = process.env.NEXT_PUBLIC_GADS_CONVERSION_ID || process.env.NEXT_PUBLIC_GTAG_ID;
    window.gtag("event", "conversion", {
      send_to: sendTo,
      value: 1.0,
      currency: "AUD",
      transaction_id: "",
    });
    window.gtag("event", "lead_thank_you", { event_category: "Lead", event_label: "thank-you-page" });
  }, []);
  return null;
}
