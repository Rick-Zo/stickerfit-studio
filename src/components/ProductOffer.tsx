"use client";

import { useEffect, useRef, type ReactNode } from "react";
import Link from "next/link";
import { starterPack } from "@/lib/products";
import { trackEvent, type MetricName } from "@/lib/analytics";

export function TrackedLink({ href, children, className, event, placement }: {
  href: string; children: ReactNode; className?: string; event: MetricName; placement: string;
}) {
  return <a href={href} className={className} onClick={() => trackEvent(event, placement)}>{children}</a>;
}

export function CheckoutLink({ placement = "product" }: { placement?: string }) {
  return <TrackedLink className="action-button" href={starterPack.checkoutUrl ?? starterPack.path}
    event="checkout_click" placement={placement}>
    {starterPack.checkoutUrl ? "Buy now with Creem" : "View product details"}
  </TrackedLink>;
}

export function ProductOffer({ placement }: { placement: string }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const threshold = 0.3;
    const observer = new IntersectionObserver((entries) => {
      if (!document.hidden && entries.some((entry) => entry.isIntersecting && entry.intersectionRatio >= threshold)) {
        trackEvent("offer_impression", placement);
      }
    }, { threshold });
    const observe = () => {
      observer.disconnect();
      if (!document.hidden && ref.current) observer.observe(ref.current);
    };
    observe();
    window.addEventListener("stickerfit-consent", observe);
    document.addEventListener("visibilitychange", observe);
    return () => {
      observer.disconnect();
      window.removeEventListener("stickerfit-consent", observe);
      document.removeEventListener("visibilitychange", observe);
    };
  }, [placement]);
  return <section ref={ref} className="product-offer" aria-label="Pricing and production workbook">
    <p className="eyebrow">Keep your next batch organized</p>
    <h3>Take your pricing into a reusable workbook.</h3>
    <p>Keep cost assumptions, listing notes and batch records together. Includes the formula-based XLSX workbook and five PDF guides.</p>
    <Link href={starterPack.path} className="action-button" onClick={() => trackEvent("offer_click", placement)}>
      Preview the workbook · ${Number(starterPack.price).toFixed(2)}
    </Link>
    <small>One-time purchase. Free calculator and exports stay free.</small>
  </section>;
}
