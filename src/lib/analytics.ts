/**
 * Sends conversion events to Google Tag Manager (container GTM-MRDB4P5J, loaded from
 * public/gtm.js). GTM forwards them to Google Analytics 4, where they can be marked as
 * key events. Event names follow GA4's recommended names so reports pick them up.
 *
 * Never put the visitor's name, email or phone number in an event: Google Analytics
 * does not allow personal data.
 */

type DataLayerEvent = Record<string, string | number | undefined>;

declare global {
  interface Window {
    dataLayer?: DataLayerEvent[];
  }
}

export function trackEvent(event: string, params: DataLayerEvent = {}): void {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, page_path: window.location.pathname, ...params });
}

/** A quote, sample or contact form was saved successfully. */
export function trackLead(params: {
  formType: string;
  productCategory?: string | null;
  productName?: string | null;
  quantity?: number | null;
  country?: string | null;
}): void {
  trackEvent("generate_lead", {
    form_type: params.formType,
    product_category: params.productCategory || undefined,
    product_name: params.productName || undefined,
    quantity: params.quantity || undefined,
    country: params.country || undefined,
  });
}
