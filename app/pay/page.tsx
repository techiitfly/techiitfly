import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import PayClient from "./PayClient";

import { SITE } from "@/content/site";
import { buildOpenGraph, buildTwitter } from "@/lib/metadata";

export const metadata: Metadata = {
  title: "Pay Your Quote",
  description:
    "Securely pay your project advance or milestone invoice for written quotes from TechIITFly.",
  alternates: {
    canonical: "/pay",
  },
  robots: {
    index: false,
    follow: false,
  },
  openGraph: buildOpenGraph({
    title: "Pay Your Quote | TechIITFly",
    description: "Securely pay your project advance or milestone invoice for written quotes from TechIITFly.",
    path: "/pay",
    image: "/og/checkout.png",
    alt: "Pay Your Quote | TechIITFly",
  }),
  twitter: buildTwitter({
    title: "Pay Your Quote | TechIITFly",
    description: "Securely pay your project advance or milestone invoice for written quotes from TechIITFly.",
    image: "/og/checkout.png",
  }),
};

export default function PayPage() {
  return (
    <>
      <Header />
      <main style={{ minHeight: "100svh", paddingTop: "80px", background: "var(--bg)" }}>
        <PayClient />
      </main>
      <Footer />
    </>
  );
}
