import type { Metadata } from "next";
import GuideHub, { type GuideStep, type GuideFaq } from "@/components/guides/GuideHub";
import { getPageDate } from "@/content/dates";
import { buildOpenGraph, buildTwitter } from "@/lib/metadata";

const path = "/ai-chatbot-guide";
const title = "AI Chatbot for Business Websites: The Complete Guide";
const description =
  "A practical guide to AI chatbots for business websites: how they work, when they are worth it, custom vs off-the-shelf, setup, testing, live data and languages.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: path },
  openGraph: buildOpenGraph({ title, description, path, image: "/og/home.png", alt: title }),
  twitter: buildTwitter({ title, description, image: "/og/home.png" }),
};

const steps: GuideStep[] = [
  {
    heading: "Understand how website chatbots work",
    body: [
      "A modern website chatbot uses an AI model to understand a visitor's question and write a reply. A good business chatbot does not answer from the model's general knowledge. It first looks up your approved information, such as service pages, policies, prices and FAQs, and answers from that. This approach is often called retrieval-augmented generation, or RAG.",
      "That difference matters. A chatbot that answers only from your information, and says so when it does not know, is far less likely to invent prices, dates or policies.",
    ],
    links: [
      ["How AI chatbots actually work, explained simply", "/blog/ai-chatbot-day-1-how-chatbots-work"],
      ["What is a token in AI? AI models explained simply", "/blog/what-is-an-ai-model-tokens-explained"],
      ["ChatGPT for customer service: custom GPT vs RAG chatbot", "/blog/chatgpt-for-customer-service-vs-rag-chatbot"],
    ],
  },
  {
    heading: "Decide whether your business needs one",
    body: [
      "A chatbot is most useful when your team answers the same questions many times a week, customers contact you outside working hours or from other time zones, and your answers already exist somewhere in writing. If you only get a few messages a week, a clear FAQ page may be enough for now.",
      "Start by listing the ten questions you answer most often. If those make up most of your messages, a chatbot is likely to save time.",
    ],
    links: [
      ["AI chatbot for small business websites: is it worth it?", "/blog/ai-chatbot-for-small-business-website"],
      ["AI chatbot for an ecommerce website", "/blog/ai-chatbot-for-ecommerce-website"],
      ["AI chatbot for yoga studios, schools and retreats", "/blog/ai-chatbot-for-yoga-studio"],
    ],
  },
  {
    heading: "Choose a ready-made tool or a custom chatbot",
    body: [
      "Off-the-shelf tools are a good start when answers come from public pages, you do not need live business data, and one language is enough. A custom chatbot makes sense when it must read live data such as stock, orders or bookings, work properly in several languages, or when wrong answers would be costly.",
      "Compare the total cost over 12 to 24 months, including the time your team spends working around a tool's limits, not just the first invoice.",
    ],
    links: [
      ["Custom AI chatbot vs off-the-shelf tool: how to choose", "/blog/custom-ai-chatbot-vs-off-the-shelf"],
      ["AI chatbot cost for a business website: price factors", "/blog/ai-chatbot-cost-for-business-website"],
    ],
  },
  {
    heading: "Set it up the right way",
    body: [
      "Collect your approved information in one place, choose the first job the chatbot should do, decide what it must never answer (for example health, legal or payment questions), and plan the handoff to a person by form, email, phone or WhatsApp.",
      "If the chatbot needs order status, stock or bookings, connect it to that data through a secure, read-only connection rather than copying the data into the chatbot.",
    ],
    links: [
      ["How to add an AI chatbot to a business website", "/blog/add-ai-chatbot-to-business-website"],
      ["How to sync an AI chatbot or voice agent with a live database", "/blog/connect-ai-chatbot-to-live-database"],
    ],
  },
  {
    heading: "Test it before you go live",
    body: [
      "Test with real questions your customers have sent you, including tricky ones and questions the chatbot should refuse. Check that it admits when it does not know, never invents prices or dates, and hands over to a person cleanly.",
      "Most chatbot failures come from guessing. Knowing the common types of AI mistakes makes them much easier to catch.",
    ],
    links: [
      ["25 questions to test an AI chatbot before you buy", "/blog/questions-to-test-ai-chatbot-before-buying"],
      ["AI hallucination examples: real chatbot mistakes and fixes", "/blog/ai-hallucination-examples"],
    ],
  },
  {
    heading: "Serve customers in their own language",
    body: [
      "If your customers come from several countries, a chatbot can reply in the visitor's language while you keep one set of information in English. Test each language you rely on before going live.",
    ],
    links: [["Multilingual AI chatbot without translating your website", "/blog/multilingual-ai-chatbot-without-translating"]],
  },
];

const faqs: GuideFaq[] = [
  {
    q: "What is an AI chatbot for a business website?",
    a: "It is a chat window on your website that uses an AI model to answer visitor questions from your approved information, such as services, prices, policies and FAQs, and passes anything it cannot answer to a person.",
  },
  {
    q: "Is an AI chatbot worth it for a small business?",
    a: "It is worth considering when you answer the same questions many times a week, get messages outside working hours or from other time zones, and your answers are already written down. With only a few messages a week, a good FAQ page may be enough.",
  },
  {
    q: "How much does an AI chatbot for a website cost?",
    a: "It depends on how much information it covers, how many languages it needs and whether it connects to live data such as orders or bookings. TechIITFly scopes and quotes each chatbot after a free call; our cost guide explains the main price factors.",
  },
  {
    q: "Can a website chatbot give wrong answers?",
    a: "Yes, if it is allowed to guess. Limit it to your approved information, make it say when it does not know, test it with real questions and give it a clear handoff to a person.",
  },
  {
    q: "Can a chatbot answer in several languages?",
    a: "Yes. A chatbot can reply in the visitor's language while using information written in English. Test each language before going live.",
  },
];

export default function AiChatbotGuidePage() {
  const pageDate = getPageDate(path);
  return (
    <GuideHub
      path={path}
      label="AI chatbot guides"
      h1="The AI chatbot guide for business websites"
      lead="How website chatbots work, when they are worth it, how to choose, set up and test one, with links to our detailed guides."
      intro="This guide is for small and mid-sized businesses in the US, UK, Europe and India thinking about adding an AI chatbot to their website. It is written by the team that builds custom website chatbots at TechIITFly, and it is honest about when you do not need one."
      short="A useful business chatbot answers only from your approved information, admits when it does not know, and hands over to a person. Start with the ten questions you answer most, choose a ready-made tool or a custom build based on whether you need live data and several languages, and test it with real customer questions before going live."
      steps={steps}
      categories={["AI & Chatbots"]}
      faqs={faqs}
      ctaText="Ask about a chatbot for your website"
      related={[
        ["AI chatbot development", "/ai-chatbot-development"],
        ["Small business website guide", "/small-business-website-guide"],
        ["YogaGarhi case study", "/work/yogagarhi"],
        ["Mathsy case study", "/work/mathsy"],
      ]}
      dateIso={pageDate.iso}
      description={description}
    />
  );
}
