# 🌌 NovaMind AI — Intelligence, Structured

[![React](https://img.shields.io/badge/React-18.3-61DAFB?logo=react)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-5.0-646CFF?logo=vite)](https://vitejs.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.0-06B6D4?logo=tailwindcss)](https://tailwindcss.com/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-11.0-0055FF?logo=framer)](https://www.framer.com/motion/)

**NovaMind AI** is a production-ready, ultra-premium AI SaaS application designed for frontend engineering excellence. Unlike basic chatbots that output walls of plain text, NovaMind converts AI prompts and uploaded documents into **structured, interactive UI components** — including Summaries, Interactive Quizzes, Timelines, Action Plans, Study Flashcard Decks, Data Tables, and SWOT Analysis reports.

---

## 🌟 Key Highlights & Engineering Features

- 🎨 **Obsidian Glassmorphic Aesthetic**: Deep dark theme (`#0A0A0F`), custom logo mark, glowing mesh background, mouse-parallax hero, micro-animations, dynamic cursor typewriters, and fluid Framer Motion page transitions.
- ⚡ **Structured Output Renderers**: 8 specialized AI modes rendering native interactive UI (flip flashcards, answerable quizzes with instant feedback, interactive action plan checklists, timelines, and SWOT matrix cards).
- 🔒 **Simulated Auth & Security Layer**: Includes Login, Sign Up, Forgot Password, protected routes, AuthContext, demo credentials, and a secure backend API abstraction layer.
- 📂 **Drag & Drop File Intelligence**: Support for PDF, DOCX, TXT, and image upload handling with size validation and preview tags.
- 💾 **State & Library Persistence**: History tracking, saved response library, theme persistence (Dark / Light mode toggle), and full keyboard shortcut support (`⌘ + Enter`, `Escape`).
- ♿ **Accessibility & Performance**: WCAG compliant colors, semantic HTML5, focus traps, keyboard navigation, zero-runtime error handling, and optimized code splitting.

---

## 🛠️ Technology Stack

| Layer | Technology |
|---|---|
| **Framework** | React 18 + Vite 5 + TypeScript |
| **Styling** | Tailwind CSS v4 + Custom Design Tokens |
| **Animations** | Framer Motion |
| **Routing** | React Router v6 |
| **Form Handling** | React Hook Form + Zod Validation |
| **Icons** | Lucide React |
| **State Management**| React Context API (`AuthContext`, `WorkspaceContext`, `ThemeContext`, `ToastContext`) |

---

## 🚀 Quick Start & Installation

### Prerequisites
- **Node.js**: `v18.0.0` or higher
- **npm**: `v9.0.0` or higher

### Steps

1. **Clone & Install Dependencies**:
   ```bash
   npm install --legacy-peer-deps
   ```

2. **Run Local Development Server**:
   ```bash
   npm run dev
   ```
   Open `http://localhost:5173` in your browser.

3. **Demo Login Credentials**:
   - **Email**: `demo@novamind.ai`
   - **Password**: `demo1234`
   *(Or enter any valid email and 6+ character password to sign in!)*

4. **Production Build & Type Check**:
   ```bash
   npm run build
   ```

---

## 🏗️ Project Architecture & Folder Structure

```
novamind-ai/
├── public/
│   ├── logo.jpg               # Brand logo mark
│   └── favicon.ico
├── src/
│   ├── components/
│   │   ├── layout/            # AppLayout, Sidebar, ProtectedRoute
│   │   ├── ui/                # Button, Input, Modal, Toast, Skeleton, Badge, Tabs
│   │   └── workspace/         # WorkspaceEditor, ResponseRenderer (8 renderers)
│   ├── context/
│   │   ├── AuthContext.tsx    # User session, login, signup, demo state
│   │   ├── ThemeContext.tsx   # Dark/Light mode toggle & persistence
│   │   ├── ToastContext.tsx   # Global toast notifications
│   │   └── WorkspaceContext.tsx # AI generation state & streaming
│   ├── services/
│   │   └── aiService.ts       # Structured AI response generator & stream simulator
│   ├── pages/
│   │   ├── LandingPage.tsx    # Premium landing with animated stats & FAQ
│   │   ├── WorkspacePage.tsx  # Main AI Prompt workspace
│   │   ├── HistoryPage.tsx    # Searchable prompt history
│   │   ├── SavedPage.tsx      # Library of saved structured outputs
│   │   ├── SettingsPage.tsx   # User profile & API security settings
│   │   ├── HelpPage.tsx       # Documentation & keyboard shortcuts
│   │   ├── LoginPage.tsx      # Auth login screen
│   │   ├── SignupPage.tsx     # Auth signup screen
│   │   └── NotFoundPage.tsx   # Custom 404 page
│   ├── types/                 # TypeScript interfaces & types
│   ├── utils/                 # Helpers (cn, formatting, clipboard, download)
│   ├── constants/             # AI modes, FAQs, nav items, sample prompts
│   ├── App.tsx                # React Router entry configuration
│   ├── index.css              # Global design system & Tailwind v4 config
│   └── main.tsx               # Root DOM mounting
└── package.json
```

---

## 🎨 Design System & Visual Identity

- **Primary Colors**: Violet (`#7C3AED`) & Indigo (`#4F46E5`)
- **Accent Colors**: Cyan (`#06B6D4`) & Emerald (`#10B981`)
- **Background**: Deep Dark (`#0A0A0F`) & Glass Surface (`rgba(255, 255, 255, 0.04)`)
- **Typography**: Inter (Body) & Geist Mono (Code/Badges)

---

## 📄 License & Attribution

Designed and built as a Senior Frontend Engineering portfolio demonstration for NovaMind AI.
