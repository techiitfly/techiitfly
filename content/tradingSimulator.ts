// Settings and messages for the free trading simulator at /trading-simulator.
// Change the WhatsApp messages here; the page and the report card read them.

export const TRADING_SIM = {
  path: "/trading-simulator",
  startingCapital: 1_000_000, // ₹10 lakh of virtual money
  chargePerOrder: 20, // flat ₹ per executed order, to show that costs add up
  defaultRiskPct: 1,

  /** Sent to TechIITFly when a student taps "Talk to us" on the report card. */
  studentWhatsAppMessage: (summary: string) =>
    `Hi TechIITFly, I just practised on your free trading simulator. ${summary} I want to learn trading properly. Can you help?`,

  /** Sent to TechIITFly by a trading academy or mentor who wants the simulator on their own site. */
  academyWhatsAppMessage:
    "Hi TechIITFly, I run a trading academy. I'd like a trading simulator like yours on our website, with our logo, to get more students.",

  /** Text a student shares with friends. The chart link lets the friend trade the same candles. */
  shareMessage: (summary: string, url: string) =>
    `${summary} Can you beat me on the same chart? Free, no sign-up: ${url}`,
};
