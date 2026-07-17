# 🤖 CompareAI: Multi-Model Consensus & Evaluation Dashboard

**CompareAI** is a premium, modern Next.js web application designed to demonstrate a **Self-Consistency and LLM Consensus model**. By querying three state-of-the-art language models concurrently, CompareAI aggregates their outputs and executes a meta-comparison step to select the absolute best response.

---

## 💡 The Core Concept: Self-Consistency & Consensus

Getting accurate answers from LLMs can be challenging due to hallucinations and variations in output quality. CompareAI implements a **Consensus Evaluation Pipeline**:

1. **Parallel Execution (Stage 1):** The user enters a prompt which is dispatched to three different model providers simultaneously using asynchronous parallel calls (`Promise.all`):
   * 🟢 **OpenAI GPT-4o**
   * 🟠 **Anthropic Claude (Opus-4-5 / 3.5)**
   * 🔵 **Google Gemini 3.1 Flash Lite**
2. **Structured Formatting:** Each model is constrained via system prompts and schema parameters to return clean, standardized JSON objects containing a `"message"` payload.
3. **Consensus Comparison (Stage 2 - The Judge):** Once all three models reply, their answers are packaged together and sent to a secondary Anthropic evaluator instance. Acting as a judge, it compares the answers based on correctness, structure, and completeness, and selects the **best response** among the three candidates without modifying it.
4. **UI Highlights:** The frontend presents all three answers side-by-side, visually highlighting the model that generated the "Best Response" with an exclusive gold-accented badge.

---

## ✨ Features

* **Real-time Concurrent Queries:** Fast execution using `Promise.all` on the server route to minimize request latency.
* **Dual View Options:** Toggle easily between **Compare Mode** (side-by-side triple grid comparison) and **Single Mode** (focusing on one specific AI model at a time).
* **Elegant Visual Indicators:** Custom SVG icons, skeleton loading states, copy-to-clipboard buttons, and indicator badges highlighting which model won the consensus evaluation.
* **Suggestion Prompts:** Interactive suggestion pills that load pre-configured prompts to get started instantly.
* **Robust Error Handling:** Completely safe API wrapper that reports configuration errors or API outages as clean JSON errors instead of raw server crashes.
* **Fully Responsive UI:** Built with standard modern Tailwind CSS, adapting smoothly to mobile, tablet, and widescreen layouts.

---

## 🛠️ Technology Stack

* **Framework:** [Next.js](https://nextjs.org/) (App Router & Serverless Routes)
* **Frontend:** React, TypeScript, Tailwind CSS
* **Validation & Schemas:** [Zod](https://zod.dev/) (ensuring structured outputs from the LLMs)
* **AI Provider SDKs:**
  * `@google/genai` (Official Google GenAI SDK)
  * `@anthropic-ai/sdk` (Official Anthropic SDK)
  * `openai` (Official OpenAI SDK)

---

## 📂 Project Directory Structure

```text
CompareAI/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── chat/
│   │   │       └── route.ts     # The main API route executing the consensus pipeline
│   │   ├── globals.css          # Global styling and custom scrollbar setup
│   │   ├── layout.tsx           # Page structure, font configurations, and metadata
│   │   └── page.tsx             # Interactive dashboard and client-side view logic
│   ├── constant.ts              # System and Comparison Prompts
│   └── schema.ts                # Structured JSON response validation schemas (Zod)
├── .env                         # Local environment variables configuration file
├── package.json                 # Dependency definitions and script configurations
└── tsconfig.json                # TypeScript compiler settings
```

---

## 🚀 Getting Started

### 1. Prerequisites
Ensure you have [Node.js](https://nodejs.org/) installed (v18+ recommended).

### 2. Install Dependencies
Navigate to the `CompareAI` folder and install the required NPM packages:
```bash
npm install
```

### 3. Configure API Keys
Create or open the `.env` file in the root of the `CompareAI` directory and add your private API keys:
```env
OPENAI_API_KEY=your-openai-api-key
ANTHROPIC_API_KEY=your-anthropic-api-key
GEMINI_API_KEY=your-gemini-api-key
```

### 4. Run the Development Server
Run the local dev server:
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your web browser to interact with the application.

---

## 🔒 Security & Best Practices

* **Server-side Execution:** All API keys and LLM requests are processed entirely on the backend (`/api/chat`), preventing your private API keys from being exposed to the client browser.
* **Never Commit Secrets:** The `.env` file is excluded from version control by default in `.gitignore`. Never commit or push your actual API keys to GitHub or any public repository.
