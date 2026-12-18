---
title: "What Is a Token in AI? And Why an AI Model Has Never Read Your Website"
metaTitle: "What Is a Token in AI and ChatGPT? Explained Simply"
description: "What are tokens in ChatGPT and other AI models? Input vs output tokens, token limits and why a chatbot must answer from your own data, in plain English."
date: "2026-11-30"
updated: "2026-12-18"
displayUpdated: "December 2026"
slug: "what-is-an-ai-model-tokens-explained"
category: "AI & Chatbots"
cover: "/blog/ai-chatbot-day-2.png"
coverAlt: "What is a token in AI? Day 2 of 45: an AI model has never read your website."
author: "Aditya Chavhan"
authorRole: "Co-founder, TechIITFly"
faqs:
  - q: "What is a token in AI?"
    a: "A token is a small piece of text that an AI model reads and writes. A short word is usually one token and a long word may be two or three. In English, 100 tokens is roughly 75 words. AI models are priced by tokens, and more tokens take longer to read."
  - q: "What are tokens in ChatGPT?"
    a: "Tokens are the pieces of text ChatGPT reads and writes. OpenAI's rule of thumb for English is that one token is about 4 characters, or three quarters of a word, so 100 tokens is roughly 75 words. Every message you send and every reply is counted in tokens."
  - q: "What are input and output tokens?"
    a: "Input tokens are everything sent to the model in a request: the question, the instructions and any attached documents. Output tokens are the reply it writes, plus any hidden reasoning tokens. The two can be priced differently, so check the provider's current pricing page."
  - q: "What is a token limit in ChatGPT and other AI models?"
    a: "It's the most tokens a model can work with in one request, often called the context window, plus a separate limit on how long the answer can be. The limits differ from model to model. Long chats and big documents have to be shortened or split to fit."
  - q: "How many words is 1 million tokens?"
    a: "Roughly 750,000 English words, using OpenAI's estimate that 100 tokens is about 75 words. It's only an estimate: the real count depends on the model and the language."
  - q: "What is an AI model?"
    a: "An AI model, such as a large language model (LLM), is a program trained on huge amounts of text to predict the next token. It keeps patterns from what it read, not copies of pages, so it writes fluently but doesn't know facts it was never given."
  - q: "What is a knowledge cutoff in AI?"
    a: "It's the date a model's training data ends. After it, the model learns nothing new on its own, so it doesn't know your latest prices, offers or policies unless they are given to it."
  - q: "Does ChatGPT know about my business or read my website?"
    a: "Usually not. A model doesn't visit your website or search Google by itself; it answers from memory. A reliable AI chatbot for business finds your own information and gives it to the model at the moment a customer asks. This is called retrieval-augmented generation (RAG)."
  - q: "Can TechIITFly build an AI chatbot for my business?"
    a: "Yes, that's what we're building, in public over 45 days: an AI chatbot that answers your customers from your own documents, Google Sheets and website. Message us on WhatsApp to get early access."
---

**A token is the small piece of text an AI model reads and writes, roughly three quarters of a word.** Tokens decide how much an AI chatbot costs and how fast it answers. But the bigger surprise for most business owners is this: the AI model behind a chatbot has never read your website. Not once.

In [Day 1](/blog/ai-chatbot-day-1-how-chatbots-work) I explained that a chatbot is autocomplete on a very large scale. Today, Day 2 of building our own **AI chatbot for business** in public, I'll answer three questions in plain English: what is an AI model, what is a token in AI (and in ChatGPT), and why a chatbot needs your own data to answer about your business.

## What is an AI model (LLM)?

An AI model, usually called an **LLM (large language model)**, is a program that learned language by reading a huge amount of text: books, articles, public websites and code. Training is one simple game repeated billions of times: guess the next token, check the real one, adjust a little.

The model doesn't keep those pages. It keeps **patterns**: which words follow which, how a polite reply sounds, what usually comes after "Our opening hours are". That's why it writes so well, and why it can't quote your price list. It never stored it.

## What is a token in AI?

AI models don't read words the way we do. They read **tokens**:

- "the" = 1 token
- "appointment" = 2 or 3 tokens
- **100 tokens ≈ 75 English words**

Tokens matter to a business for two reasons:

1. **Cost.** AI providers charge per token, for the question you send and the answer you get back.
2. **Speed.** The model must read every token before it answers. In our tests this week, a small AI model running on a laptop took **7 to 30 seconds** just to read a question plus a few pages of business information (about 3,000 tokens). A hosted model like Gemini started answering in **about 1 second**.

This is why, when we build an AI chatbot, we send the model only the few pieces of information it needs, not your whole website.

## What are tokens in ChatGPT?

ChatGPT counts text in tokens too, and so does every chatbot built on OpenAI's models. OpenAI's own rule of thumb for English is that [one token is about 4 characters, or three quarters of a word](https://help.openai.com/en/articles/4936856-what-are-tokens-and-how-to-count-them). Other languages split differently, so the same message in Spanish or Hindi can come out at a different count.

Want to see it for yourself? Paste a sentence into OpenAI's free [Tokenizer](https://platform.openai.com/tokenizer). It shows how your text is split and how many tokens it uses.

### Input tokens and output tokens

Every request to a model has two sides:

- **Input tokens:** everything sent to the model. In a business chatbot that's the customer's question, the chatbot's instructions and the pieces of your information attached to it.
- **Output tokens:** the reply the model writes. Reasoning models also use hidden "thinking" tokens, and OpenAI bills those as output too.

Input and output tokens can be priced differently, and the rates change often, so check the provider's [pricing page](https://openai.com/api/pricing/) rather than an old blog post. In the tests above, a question plus the business information came to about 3,000 input tokens, while the answer a customer needs is usually a few sentences. For a business chatbot, the input side tends to be the bigger one.

### Token limits (the context window)

Each model can only work with a fixed number of tokens in one request. This is called the **context window**, and there's a separate limit on how long the answer can be. Both differ from model to model. When a long chat or a big document goes over the limit, something has to be shortened, split or left out.

That's the second reason we never paste a whole website into the model. Sending only the pieces that match the question keeps it inside the limit, and it's cheaper and faster too.

### How many words is 1 million tokens?

Using OpenAI's estimate of 100 tokens for 75 words, **1 million tokens is roughly 750,000 English words**. You'll see "per 1M tokens" on most AI pricing pages, so it helps to know what that means in words.

## What is a knowledge cutoff?

Every model stops learning on a fixed date, its **knowledge cutoff**. Your new menu, this month's offer, the price you changed yesterday: the model has never seen them.

And here's the part most people miss: **an AI model doesn't look things up by itself.** It doesn't visit your website or search Google when a customer asks a question. It answers from memory, and if the answer isn't there, it still answers. That's how chatbots end up confidently wrong.

## How an AI chatbot for business should work: RAG

The fix has a name: **retrieval-augmented generation (RAG)**. Instead of trusting the model's memory, the chatbot:

1. keeps the business's own information: documents, spreadsheets, Google Sheets and website;
2. finds the few pieces that match each customer question;
3. hands them to the model with the question, so the answer comes from your data.

That's how our chatbot works in our MVP. We also keep the model swappable: OpenAI, Claude, Gemini, or a free local model for testing. Models improve every few months, and your business shouldn't be locked into one.

## One question to ask before you buy a chatbot

Whether you're comparing a **chatbot for your website** or talking to an **AI chatbot development company**, ask: **"Where do its answers about my business come from?"** A good answer is "from your own documents and website, updated when they change". A risky answer is "the AI just knows".

What's one thing you assumed AI already knew about your business? Tell me, I read every message.

[Button: Ask me on WhatsApp]

*Next, [Day 3: AI hallucination examples](/blog/ai-hallucination-examples), and why a confident wrong answer is the most dangerous one.*
