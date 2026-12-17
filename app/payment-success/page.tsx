import type { Metadata } from "next";
import { Suspense } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import PaymentSuccessClient from "./PaymentSuccessClient";

import { SITE } from "@/content/site";
import { buildOpenGraph, buildTwitter } from "@/lib/metadata";

export const metadata: Metadata = {
  title: "Payment Received",
  description: "Payment confirmed. Your website project slot is booked with TechIITFly.",
  alternates: {
    canonical: "/payment-success",
  },
  robots: {
    index: false,
    follow: false,
  },
  openGraph: buildOpenGraph({
    title: "Payment Received | TechIITFly",
    description: "Payment confirmed. Your website project slot is booked with TechIITFly.",
    path: "/payment-success",
    image: "/og/checkout.png",
    alt: "Payment Received | TechIITFly",
  }),
  twitter: buildTwitter({
    title: "Payment Received | TechIITFly",
    description: "Payment confirmed. Your website project slot is booked with TechIITFly.",
    image: "/og/checkout.png",
  }),
};

export default function PaymentSuccessPage() {
  return (
    <>
      <Header />
      <main style={{ minHeight: "100svh", paddingTop: "80px", background: "var(--bg)" }}>
        <Suspense
          fallback={
            <div style={{ textAlign: "center", padding: "100px 24px", color: "var(--muted)" }}>
              Loading booking confirmation...
            </div>
          }
        >
          <PaymentSuccessClient />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
