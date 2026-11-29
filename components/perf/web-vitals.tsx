"use client";

import { sendGAEvent } from "@next/third-parties/google";
import { useReportWebVitals } from "next/web-vitals";

type Metric = Parameters<Parameters<typeof useReportWebVitals>[0]>[0];

/**
 * Sends Core Web Vitals to GA4 as events (Google's recommended shape), so they cost no
 * Vercel requests. In GA4, register `metric_rating` and `metric_value` as custom
 * dimensions/metrics to chart them; `value` is the metric in ms (CLS × 1000).
 */
function report(metric: Metric) {
  if (process.env.NODE_ENV !== "production") return;
  sendGAEvent("event", metric.name, {
    value: Math.round(metric.name === "CLS" ? metric.value * 1000 : metric.value),
    metric_id: metric.id,
    metric_value: metric.value,
    metric_delta: metric.delta,
    metric_rating: metric.rating,
    navigation_type: metric.navigationType,
    non_interaction: true,
  });
}

export function WebVitals() {
  useReportWebVitals(report);
  return null;
}
