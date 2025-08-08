This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Overview

This is a ChatGPT style - AI chatbot using the free Ollama API created using the power of AI itself.

It allows you to have natural, conversational interactions with an AI model — just like ChatGPT — but without requiring an OpenAI API key.

Tech Stack:
Frontend: Next.js + TypeScript + Tailwind CSS
Backend: Ollama API (free)

Why Ollama?
Unlike services like ChatGPT which require paid API keys, Ollama lets you run and use large language models freely, either locally or in the cloud. This makes the project completely free to use and easy to experiment with.


## Getting Started

First, run the development server:

```bash
ollama serve
ollama run llama3
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.