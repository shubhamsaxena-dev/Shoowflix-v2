import { GoogleTagManager } from "@next/third-parties/google";
import { Analytics as VercelAnalytics } from "@vercel/analytics/next";
import { WebVitals } from "@/components/perf/web-vitals";

type Provider = "google" | "vercel" | "none";

const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID;

/**
 * Feature flag: NEXT_PUBLIC_ANALYTICS_PROVIDER = "google" | "vercel" | "none".
 * When unset, falls back to "google" if a GTM ID is configured, otherwise "none".
 * - google: GA4 via Google Tag Manager, plus Web Vitals pushed to the dataLayer.
 *   Costs no Vercel usage.
 * - vercel: Vercel Web Analytics. Events count against the plan's quota
 *   (Hobby: 50K/month; collection pauses when exceeded, deployments keep running).
 */
function resolveProvider(): Provider {
  const flag = process.env.NEXT_PUBLIC_ANALYTICS_PROVIDER?.trim().toLowerCase();
  if (flag === "google" || flag === "vercel" || flag === "none") return flag;
  if (flag) {
    console.warn(`Unknown NEXT_PUBLIC_ANALYTICS_PROVIDER "${flag}", analytics disabled.`);
    return "none";
  }
  return GTM_ID ? "google" : "none";
}

export function SiteAnalytics() {
  const provider = resolveProvider();

  if (provider === "vercel") return <VercelAnalytics />;

  if (provider === "google") {
    if (!GTM_ID) {
      console.warn("NEXT_PUBLIC_ANALYTICS_PROVIDER is google but NEXT_PUBLIC_GTM_ID is empty.");
      return null;
    }
    return (
      <>
        <GoogleTagManager gtmId={GTM_ID} />
        <WebVitals />
      </>
    );
  }

  return null;
}
