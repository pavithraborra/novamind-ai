# NovaMind AI — AI-Powered Study Intelligence Platform

[![React](https://img.shields.io/badge/React-19.0-61DAFB?logo=react)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-6.1-646CFF?logo=vite)](https://vitejs.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6?logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.1-06B6D4?logo=tailwindcss)](https://tailwindcss.com/)
[![Express.js](https://img.shields.io/badge/Express.js-4.21-000000?logo=express)](https://expressjs.com/)
[![Gemini 2.5 Flash](https://img.shields.io/badge/Google_Gemini-2.5_Flash-8E75B2?logo=google)](https://deepmind.google/technologies/gemini/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-12.3-0055FF?logo=framer)](https://www.framer.com/motion/)

**NovaMind AI** is a production-ready, full-stack AI-powered study intelligence platform that transforms user prompts and uploaded study documents into structured educational experiences instead of plain AI text. It leverages **Google Gemini 2.5 Flash** through a secure **Express.js** backend and presents responses as interactive UI components including summaries, quizzes, flashcards, study roadmaps, SWOT analyses, comparison tables, and timelines.

The project is fully deployed and uses a secure backend architecture where API keys are never exposed to the frontend browser layer.

---

## 🌐 Live Demo & Deployment Links

| Environment | Service | Live URL |
|---|---|---|
| **Frontend App** | Vercel | [https://novamind-ai-ten.vercel.app](https://novamind-ai-ten.vercel.app) |
| **Backend API** | Render | [https://novamind-ai-7lqo.onrender.com](https://novamind-ai-7lqo.onrender.com) |
| **Health Check** | Render | [https://novamind-ai-7lqo.onrender.com/api/health](https://novamind-ai-7lqo.onrender.com/api/health) |

---

## 🛠️ Technology Stack

### Frontend
- **Framework**: React 19 + Vite 6 + TypeScript
- **Styling**: Tailwind CSS v4 + Custom Design System
- **Animations**: Framer Motion 12
- **Form Management**: React Hook Form + Zod Schema Validation
- **Icons**: Lucide React
- **HTTP Client**: Axios

### Backend
- **Runtime & Framework**: Node.js + Express.js 4
- **CORS & Environment**: CORS + dotenv
- **Document Ingestion**: Mammoth (.docx plain-text parser)

### Artificial Intelligence
- **LLM Engine**: Google Gemini 2.5 Flash (`gemini-2.5-flash`) via `@google/genai` SDK
- **Output Format**: Strict `application/json` schema enforcement

### Deployment
- **Frontend Hosting**: Vercel
- **Backend Hosting**: Render

---

## ⚡ Key Features

- **Google Gemini 2.5 Flash Study Assistant**: Real-time AI processing using Google's latest multimodal LLM.
- **Secure Backend Architecture**: All AI prompt routing and secret API keys remain strictly on the server side.
- **REST API Communication**: Clean separation of concerns between client UI and Express server layer.
- **Document & File Analysis**: Upload and parse Word `.docx` and `.txt` files directly into clean context text.
- **Structured Summaries**: Key takeaways, executive overviews, reading time estimates, and topic tags.
- **Interactive Practice Quizzes**: 5-question multiple choice quizzes with instant grading and detailed explanation breakdowns.
- **3D Flip Study Flashcards**: Active recall flashcard decks with card flipping and study progress tracking.
- **Action Plans & Roadmaps**: Prioritized study steps (`high`/`medium`/`low`), time estimates, and completion progress bars.
- **Study Timelines**: Chronological milestone paths for tracking topics and prep phases over time.
- **SWOT Analysis**: Evaluate study readiness with a 4-quadrant Strength, Weakness, Opportunity, and Threat matrix.
- **Comparative Tables**: Structured matrix comparisons to break down complex subjects.
- **History Management**: Full history log of past prompts with real-time search, category filtering, and item deletion.
- **Saved Response Library**: Save structured outputs for offline review with instant JSON copy and export actions.
- **Authentication Flow**: User sign-in and sign-up workflow with Zod form validation and protected routes.
- **Modern Responsive Interface**: Obsidian dark theme (`#0A0A0F`), Light Mode toggle, glassmorphism cards, and fluid Framer Motion transitions.
- **Production-Grade Error Handling**: Robust fallbacks for malformed JSON, schema validation repairs, timeouts, loading spinners, and stale request cancellation (`AbortController`).

---

## 📐 System Architecture

```text
User
  │
  ▼
React + Vite Frontend (Vercel)
  │
  │  POST /api/generate
  ▼
Express Backend (Render)
  │
  │  Google GenAI SDK (gemini-2.5-flash)
  ▼
Google Gemini 2.5 Flash
  │
  │  Strict JSON Response
  ▼
Interactive Educational UI (Flashcards, Quizzes, Plans)
```

---

## 📁 Project Structure

```
novamind-ai/
│
├── public/
│   ├── logo.jpg               # Custom brand logo mark
│   └── favicon.ico
│
├── src/
│   ├── components/
│   │   ├── layout/            # AppLayout, Sidebar, ProtectedRoute
│   │   ├── ui/                # Button, Input, Modal, Toast, Skeleton, Badge, DemoModal
│   │   └── workspace/         # WorkspaceEditor, ResponseRenderer (8 renderers)
│   ├── pages/
│   │   ├── LandingPage.tsx    # Hero, Features, Stats, Testimonials, FAQ, Footer
│   │   ├── WorkspacePage.tsx  # Main AI Prompt & Document Workspace
│   │   ├── HistoryPage.tsx    # Searchable prompt history
│   │   ├── SavedPage.tsx      # Saved output library with JSON export
│   │   ├── SettingsPage.tsx   # User profile & theme settings
│   │   ├── HelpPage.tsx       # Keyboard shortcuts & documentation
│   │   ├── LoginPage.tsx      # Auth login screen
│   │   ├── SignupPage.tsx     # Auth signup screen
│   │   └── NotFoundPage.tsx   # Custom 404 page
│   ├── context/
│   │   ├── AuthContext.tsx    # User session state & usage tracking
│   │   ├── ThemeContext.tsx   # Dark/Light mode theme engine
│   │   ├── ToastContext.tsx   # Notification toast provider
│   │   └── WorkspaceContext.tsx # AI generation state & streaming
│   ├── services/
│   │   └── aiService.ts       # Frontend REST client & schema repair parser
│   ├── utils/
│   │   ├── fileExtractor.ts   # Mammoth .docx & text parser
│   │   └── index.ts           # Classnames, formatters, clipboard helpers
│   ├── types/                 # TypeScript type definitions
│   └── App.tsx                # React Router root configuration
│
├── server/
│   └── server.js              # Express.js backend server with Gemini 2.5 Flash
│
├── .env                       # Environment configuration
├── package.json               # Node.js dependencies & scripts
├── vite.config.ts             # Vite configuration & API proxy
├── vercel.json                # Vercel deployment configuration
└── README.md                  # Documentation
```

---

## 💻 Installation & Setup

### Prerequisites
- **Node.js**: `v18.0.0` or higher
- **npm**: `v9.0.0` or higher

### 1. Install Dependencies
```bash
npm install
```

### 2. Frontend Development Server (Vite)
Starts the Vite dev server on `http://localhost:5173`:
```bash
npm run dev
```

### 3. Backend Express Server
Starts the Express proxy server on `http://localhost:3001` (or port specified in `.env`):
```bash
npm run server
```

### 4. Build for Production
Compiles TypeScript and creates optimized frontend production bundles in `dist/`:
```bash
npm run build
```

> **Note**: The frontend runs using **Vite** while the backend server runs using **Express.js**. During development, Vite proxies `/api` requests to the Express server running on port `3001`.

---

## 🔑 Environment Variables

Create a `.env` file in the project root directory:

```env
# Backend Server Configuration
PORT=10000
GEMINI_API_KEY=your_gemini_api_key_here
```

> **Security Note**: All secret API keys remain securely on the Express backend server and are **never** exposed to client browser JavaScript.

---

## 📡 API Documentation

### 1. Generate Structured Study Content
Sends a prompt and optional file text to Google Gemini 2.5 Flash and returns a structured JSON payload.

- **Endpoint**: `POST /api/generate`
- **Headers**: `Content-Type: application/json`

#### Request Body
```json
{
  "prompt": "Create a practice quiz on React Hooks",
  "mode": "quiz",
  "fileContent": "Optional extracted document text content...",
  "fileName": "lecture-notes.docx"
}
```

#### Response Body (`200 OK`)
```json
{
  "success": true,
  "type": "quiz",
  "mode": "quiz",
  "prompt": "Create a practice quiz on React Hooks",
  "data": [
    {
      "id": "1",
      "question": "What is the primary rule when calling React Hooks?",
      "options": [
        "Call them only at the top level of React functions",
        "Call them inside standard JavaScript loops",
        "Call them in class component render methods",
        "Call them inside event listeners asynchronously"
      ],
      "correctIndex": 0,
      "explanation": "Hooks must be called at the top level to guarantee they execute in the exact same order on every render."
    }
  ],
  "metadata": {
    "model": "gemini-2.5-flash",
    "tokensUsed": 420,
    "processingTime": 1100
  }
}
```

---

### 2. Server Health Check
Returns the operational status of the Express server and Gemini SDK configuration.

- **Endpoint**: `GET /api/health`

#### Response Body (`200 OK`)
```json
{
  "status": "ok",
  "server": "NovaMind Express Proxy",
  "geminiConfigured": true
}
```

---

## 🎨 Design System & Aesthetics

- **Primary Color Palette**: Violet (`#7C3AED`) & Indigo (`#4F46E5`)
- **Accent Color Palette**: Cyan (`#06B6D4`) & Emerald (`#10B981`)
- **Dark Theme Background**: Obsidian Dark (`#0A0A0F`) with Glassmorphism Overlays (`rgba(255, 255, 255, 0.04)`)
- **Typography**: Inter (Body & Headings), Geist Mono (Code & Metadata)
- **Micro-Animations**: Framer Motion spring physics, hover card lifts, and ripple button effects
- **Responsive Layout**: Fluid breakpoints catering to mobile (375px+), tablet (768px+), and desktop (1280px+) screens
- **Accessibility**: WCAG-compliant color contrast ratios, semantic HTML5 elements, and keyboard navigation support

---

## 🚀 Deployment Details

- **Frontend**: Hosted on **Vercel** at [https://novamind-ai-ten.vercel.app](https://novamind-ai-ten.vercel.app)
- **Backend API**: Hosted on **Render** at [https://novamind-ai-7lqo.onrender.com](https://novamind-ai-7lqo.onrender.com)
- **API Proxy Architecture**: Frontend requests are securely proxied through the Express backend on Render before reaching Google Gemini. No API keys are exposed to end users.

---

## 📄 License & Attribution

Designed and built as a full-stack engineering project for **NovaMind AI**.
