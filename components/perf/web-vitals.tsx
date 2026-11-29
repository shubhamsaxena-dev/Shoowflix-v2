"use client";

import { sendGTMEvent } from "@next/third-parties/google";
import { useReportWebVitals } from "next/web-vitals";

type Metric = Parameters<Parameters<typeof useReportWebVitals>[0]>[0];

/**
 * Pushes Core Web Vitals into the GTM dataLayer as a `web_vitals` event, so they cost no
 * Vercel requests. In GTM, forward them to GA4 with a GA4 Event tag fired on the custom
 * event `web_vitals` (event name {{metric_name}}, parameters from the dataLayer variables
 * below). `value` is the metric in ms (CLS × 1000).
 */
function report(metric: Metric) {
  if (process.env.NODE_ENV !== "production") return;
  sendGTMEvent({
    event: "web_vitals",
    metric_name: metric.name,
    metric_id: metric.id,
    metric_value: metric.value,
    metric_delta: metric.delta,
    metric_rating: metric.rating,
    navigation_type: metric.navigationType,
    value: Math.round(metric.name === "CLS" ? metric.value * 1000 : metric.value),
  });
}

export function WebVitals() {
  useReportWebVitals(report);
  return null;
}
