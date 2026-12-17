---
title: "AI Hallucination Examples: Why Chatbots Make Things Up (and How to Stop It)"
metaTitle: "AI Hallucination Examples: Real Chatbot Mistakes and Fixes"
description: "Real AI hallucination examples from our own chatbot: it guessed a visitor's city, then admitted it. Why chatbots make things up and how we stop wrong answers."
date: "2026-12-01"
updated: "2026-12-08"
displayUpdated: "December 2026"
slug: "ai-hallucination-examples"
category: "AI & Chatbots"
cover: "/blog/ai-chatbot-day-3.png"
coverAlt: "AI hallucination examples: why bots make things up. Day 3 of 45."
author: "Aditya Chavhan"
authorRole: "Co-founder, TechIITFly"
faqs:
  - q: "What is an AI hallucination?"
    a: "An AI hallucination is when an AI states something false with the same confidence it uses for facts. It happens because a language model writes the most likely next words; when it's missing a fact, it fills the gap instead of saying it doesn't know."
  - q: "What are some examples of AI hallucinations?"
    a: "From our own chatbot: it told a visitor in India that Rishikesh was their nearest campus without knowing their city, said it couldn't speak French although it can, and described a course as Bali-only when it runs in three places. Each answer sounded helpful, which is what makes hallucinations risky."
  - q: "Why do AI chatbots hallucinate?"
    a: "An AI model learned patterns from text and doesn't look facts up by itself. If the information isn't given to it when a customer asks, it still answers with something plausible. Prices, dates, places and names are where this goes wrong most."
  - q: "How do you prevent AI hallucinations in a business chatbot?"
    a: "You can't make them impossible, but you can make them rare and visible: answer only from the business's own content, check every number in an answer against that content, ask the visitor a question when the answer depends on them, and review answers visitors mark as unhelpful."
  - q: "Can TechIITFly build an AI chatbot for my business?"
    a: "Yes. We're building an AI chatbot in public over 45 days that answers customers from your own website, documents and Google Sheets, and checks itself for confident wrong answers. Message us on WhatsApp to get early access."
  - q: "What are famous examples of AI hallucinations?"
    a: "Three well-known public cases. In 2023, Google's Bard chatbot wrongly said in its launch demo that the James Webb Space Telescope took the first picture of a planet outside our solar system. Also in 2023, a New York judge fined lawyers who filed a brief citing court cases that ChatGPT had invented. In 2024, a Canadian tribunal held Air Canada responsible for a refund rule its website chatbot had made up."
  - q: "What are examples of AI hallucinations in law?"
    a: "The best-known case is from 2023 in New York, where lawyers filed a court brief that cited several cases ChatGPT had made up, and the judge fined them. Courts in other countries have since reported similar invented citations, which is why legal teams now check every source an AI tool gives them."
---

Last night around 11 pm I was testing our chatbot the way a real visitor would. Typing in Hinglish, a bit lazy, a bit vague. I told it I want to do the 300-hour yoga course and don't want to travel far. Then: "abhi mai India mai hu." I'm in India right now.

It answered with total confidence: Rishikesh is the best option for you.

Except the school has two campuses in India. If I lived in Pune or Bangalore, Varkala would be much closer. So I asked it, "how do you know I'm near Rishikesh?" And it said, very politely, that it had guessed.

That's an AI hallucination. Not a crazy answer. A calm, helpful-sounding one that happens to be made up. This is Day 3 of building our own AI chatbot for business in public, and honestly this was the most useful bug of the week.

## Why do chatbots make things up?

In [Day 1](/blog/ai-chatbot-day-1-how-chatbots-work) I explained that a chatbot is autocomplete on a very large scale. In [Day 2](/blog/what-is-an-ai-model-tokens-explained) I wrote that an AI model never read your website. It learned patterns from text, and it doesn't look anything up on its own. So when it's missing a fact, it doesn't stop and say "I don't know". It writes whatever sounds most likely next.

Most of the time that's fine. But "most likely" is not the same as "true". And it goes wrong exactly where it hurts a business: prices, dates, places, names.

## More AI hallucination examples from the same week

The Rishikesh one wasn't alone.

Someone asked the bot, "Can you speak French?" It said no. It can. It answers in any language. It just "felt" like a bot should say no.

Then I asked about the 300-hour course and it only talked about Bali. The course runs in all three places. Our search had handed it mostly Bali pages, so from its point of view Bali was the whole world.

None of these looked broken. A visitor would have believed every one.

## What we changed

I don't think you can make an AI that's never wrong. Anyone selling that is, well, hallucinating. What you can do is make wrong answers hard to slip through.

First, numbers. Every price, date or number the bot says now has to exist in the business's own content. To test it we planted a fake answer, "the 14-day Bali retreat is $299 with free flights". It got flagged straight away. The real price is $1,250.

Second, when the answer depends on you, the bot now asks. "Which city are you in?" before it recommends a campus. When I said Pune, it suggested Varkala and explained why.

Third, the 👎 button actually does something now. When a visitor marks an answer unhelpful, another AI reads the whole chat within seconds, figures out what went wrong and writes a small lesson, like "ask the visitor's city before recommending a location". The bot follows it from the next conversation.

It's not perfect. But I'd much rather have a bot that says "which city?" than one that's confidently wrong to a paying customer.

If you're comparing chatbots, ask the vendor one thing: what happens when it doesn't know? That answer tells you a lot. (If you'd like to see how ours handles it, [talk to us](/contact).)

Has a chatbot ever told you something false with a straight face? I'd love to hear it.

[Button: Ask me on WhatsApp]

*Next, [Day 4: a 60-second live demo of our multilingual AI chatbot](/blog/multilingual-ai-chatbot-without-translating) answering 8 languages without translating the website.*


## Explore a chatbot for your business

Our chatbot is in development. Explore [AI chatbot development and early-access pilots](/ai-chatbot-development) for scope, limitations and how we evaluate a project with your business information.
