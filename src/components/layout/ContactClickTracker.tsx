"use client";

import { useEffect } from "react";
import { trackEvent } from "@/lib/analytics";

/**
 * Counts clicks on WhatsApp, email and phone links anywhere on the site, so Google
 * Analytics shows leads that skip the quote form. One listener covers every link,
 * including ones added later. Sends the link type only, never the number or address.
 */
export default function ContactClickTracker() {
  useEffect(() => {
    function onClick(e: MouseEvent) {
      const link = (e.target as Element | null)?.closest?.("a[href]");
      if (!link) return;
      const href = link.getAttribute("href") || "";
      let method: string | null = null;
      if (/^https?:\/\/(wa\.me|api\.whatsapp\.com|web\.whatsapp\.com)\//i.test(href)) method = "whatsapp";
      else if (href.startsWith("mailto:")) method = "email";
      else if (href.startsWith("tel:")) method = "phone";
      if (!method) return;
      trackEvent("contact_click", { contact_method: method });
    }
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);

  return null;
}
