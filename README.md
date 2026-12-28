# Krishi Mitra — Cooperative Assistance Companion

**Krishi Mitra** is a multilingual, AI-powered web application designed to help Indian farmers, Primary Agricultural Credit Society (PACS) members, cooperative society office-bearers, and rural citizens understand cooperative laws, government schemes, crop insurance (PMFBY), agricultural credit (KCC), and grievance redressal procedures in plain language.

It supports **English (`en`)**, **Kannada (`kn` / ಕನ್ನಡ)**, and **Hindi (`hi` / हिन्दी)** across the entire interface, AI chat assistant, predefined prompt library, and browser voice input/output.

---

## Table of Contents

1. [What the Application Does](#what-the-application-does)
2. [Tech Stack](#tech-stack)
3. [System Architecture](#system-architecture)
4. [File & Directory Structure](#file--directory-structure)
5. [End-to-End Application Flow](#end-to-end-application-flow)
6. [Component-by-Component Breakdown](#component-by-component-breakdown)
7. [Data & Localization Layer](#data--localization-layer)
8. [Backend Server & API Reference](#backend-server--api-reference)
9. [Gemini AI Integration & Grounding Fallback](#gemini-ai-integration--grounding-fallback)
10. [Client-Side Persistence (`localStorage`)](#client-side-persistence-localstorage)
11. [Design System, Typography & Accessibility](#design-system-typography--accessibility)
12. [Setup, Configuration & Running Locally](#setup-configuration--running-locally)
13. [Build & Production Notes](#build--production-notes)
14. [Prototype Limitations & Notes](#prototype-limitations--notes)

---

## What the Application Does

Krishi Mitra brings five core views into a single unified web app:

1. **Home (`home`)** — Landing dashboard with a hero section, **6 quick-assistance topic cards** (jumping straight into pre-seeded AI chats or the grievance form), a preview of featured government schemes, a grievance redressal callout with live logged count, and a directory of official portals.
2. **AI Chat Assistant (`chat`)** — Conversational workspace powered by Google's Gemini API (`@google/genai` SDK) with:
   - Multilingual replies in simple Indian English, Kannada, or Hindi
   - **28 categorized suggested questions** and **5 pre-built sample walkthrough conversations**
   - **Voice input** (Web Speech API `SpeechRecognition`) and **Read Aloud** (Web Speech API `speechSynthesis`) synced to the active language (`en-IN`, `kn-IN`, `hi-IN`)
   - Grounded source citations (or inferred official government portal links when search grounding is unavailable)
   - Copy-to-clipboard, retry on failure, inline language switcher that preserves history, and two-step clear-chat confirmation
3. **Government Schemes (`schemes`)** — Detailed cards for **4 cooperative and agricultural schemes** (eligibility, key application steps, official portal links, and one-click "Ask Assistant" buttons).
4. **Grievance Redressal (`grievance`)** — Prototype grievance logging form with client-side validation (Indian 10-digit mobile number, state/district cascading dropdowns across 10 states, category selection, minimum description length, optional file attachment metadata check), auto-generated reference IDs (`SHK-YYYY-XXXXXX`), official escalation guidance, and a local history panel.
5. **Official Resources (`resources`)** — Curated directory of **5 official Indian government and institutional portals** (Ministry of Cooperation, National Portal of India, PMFBY, NABARD, and Digital India).

Additionally, a slide-over **Profile Drawer** lets users save their preferred language, name, state, district, and cooperative society name locally so the grievance form pre-fills automatically.

---

## Tech Stack

| Layer | Technology | Version / Notes |
| --- | --- | --- |
| Frontend UI | React + TypeScript | `react@^19.0.1`, `typescript@^7.0.2` |
| Styling | Tailwind CSS v4 | `@tailwindcss/vite@^4.3.3`, custom theme tokens in `src/index.css` |
| Icons | Lucide React | `lucide-react@^0.546.0` |
| Bundler / Dev Middleware | Vite | `vite@^8.3.0`, `@vitejs/plugin-react@^6.1.1` |
| Backend Server | Express | `express@^4.21.2` (serves both `/api/*` and frontend) |
| AI SDK | Google Gen AI SDK | `@google/genai@^2.4.0` (`ai.interactions.create`) |
| AI Model | Gemini | `gemini-3.5-flash-lite` |
| Environment Config | dotenv | `dotenv@^17.2.3` |
| Dev Runner | tsx | `tsx@^4.21.0` (`npm run dev` runs `tsx server.ts`) |
| Browser APIs | Web Speech API & Web Storage API | Speech-to-text, text-to-speech, `localStorage`, Clipboard API |

---

## System Architecture

Krishi Mitra uses a **single-server full-stack architecture**: one Express process (`server.ts`) serves both the REST API (`/api/*`) and the React SPA (via Vite middleware in development, or static files from `dist/` in production). This keeps the Gemini API key strictly on the server and avoids CORS issues.

```mermaid
flowchart TD
    subgraph Browser["Browser (React 19 + Tailwind v4 SPA)"]
        App["App.tsx (State, View Switching, localStorage Sync)"]
        Navbar["Navbar + ProfileDrawer"]
        Views["Views: HomeView | ChatWorkspace | SchemesView | GrievanceSection | ResourcesView"]
        Speech["Web Speech API (Mic Input & TTS Output)"]
        Storage["localStorage (Language, Chat, Grievances, Profile)"]

        App --> Navbar
        App --> Views
        Views <--> Speech
        App <--> Storage
    end

    subgraph Server["Node.js + Express Server (server.ts, Port 3000)"]
        Health["GET /api/health"]
        ChatAPI["POST /api/chat"]
        Static["Vite Middleware (dev) / dist/ Static Files (prod)"]
        Prompt["System Instruction + Message Sanitizer"]
        Sources["Citation Extractor / Official Portal Inferrer"]

        ChatAPI --> Prompt
        ChatAPI --> Sources
    end

    subgraph External["External Services"]
        Gemini["Google Gemini API (gemini-3.5-flash-lite)"]
        Search["Google Search Grounding Tool"]
    end

    Views -->|"fetch('/api/chat')"| ChatAPI
    Browser -->|"Page & Asset Requests"| Static
    ChatAPI -->|"Attempt 1: Grounded (maxRetries: 0)"| Gemini
    Gemini -.->|"Optional tool"| Search
    ChatAPI -->|"Fallback on 400 / 429: Ungrounded"| Gemini
```

### Key Architectural Decisions

- **API key security:** `GEMINI_API_KEY` is loaded only inside `server.ts` via `dotenv/config` and never exposed to the client bundle.
- **Single-port dev & prod:** Express runs on `PORT` (default `3000`, bound to `0.0.0.0` so both `localhost` and LAN devices can reach it, logging `http://localhost:3000`).
- **State-driven navigation:** Views are switched via `activeView` React state in `App.tsx` rather than a URL router, keeping the prototype lightweight with instant transitions and smooth scroll-to-top.
- **Zero-backend demo persistence:** User profile, preferred language, chat messages, and demo grievances live in `window.localStorage` so the app is immediately usable without a database.

---

## File & Directory Structure

```text
krishi-mitra/
├── .env                          # Local secrets (gitignored; contains GEMINI_API_KEY)
├── .env.example                  # Template showing GEMINI_API_KEY and APP_URL
├── .gitignore                    # Ignores node_modules, dist, build, logs, and .env*
├── index.html                    # HTML shell, SEO/OG metadata, Google Fonts imports
├── package.json                  # Dependencies and npm scripts
├── package-lock.json             # Locked dependency tree
├── server.ts                     # Express backend, /api/health, /api/chat, Vite/static hosting
├── tsconfig.json                 # TypeScript configuration (ES2022, bundler mode, React JSX)
├── vite.config.ts                # Vite config (React, Tailwind v4, copy-unbundled-src-assets plugin)
└── src/
    ├── main.tsx                  # React root mount point
    ├── index.css                 # Tailwind v4 @theme tokens, fonts, base styles, animations
    ├── types.ts                  # Shared TypeScript interfaces and union types
    ├── App.tsx                   # Top-level state manager, API caller, view & drawer orchestrator
    ├── assets/
    │   └── images/
    │       ├── hero_cooperative_field_1797957584827.jpg    # Home hero banner photo
    │       ├── sahakar_assistant_avatar_1797957585198.jpg  # Brand & assistant avatar
    │       ├── pacs_center_visual_1797957586120.jpg        # PACS Computerization scheme image
    │       └── crop_insurance_field_1797957587254.jpg      # PMFBY scheme image
    ├── data/
    │   ├── content.ts            # Assets map, topics, 28 prompts, 5 sample chats, 4 schemes, 5 portals, 10 states/districts
    │   └── translations.ts       # Full UI string dictionary (en / kn / hi), LANGUAGE_OPTIONS, pickText() helper
    └── components/
        ├── Navbar.tsx            # Sticky header, navigation links, language selector, profile trigger, mobile menu
        ├── HomeView.tsx          # Hero, 6 topic cards, 2 featured scheme cards, grievance teaser, resources list
        ├── ChatWorkspace.tsx     # Full AI chat interface, prompt sidebar, voice I/O, citations, controls
        ├── MessageContent.tsx    # Lightweight markdown-like renderer (bold, bullets, numbered lists, clickable URLs)
        ├── SchemesView.tsx       # Full 4-scheme catalog with eligibility, application steps, and Ask Assistant actions
        ├── GrievanceSection.tsx  # Validated demo complaint form, reference ID receipt, escalation steps, history
        ├── ResourcesView.tsx     # 5 official portal cards with descriptions and external links
        ├── ProfileDrawer.tsx     # Slide-over local profile & language settings drawer with recent grievance summary
        └── Footer.tsx            # Brand summary, helpline info, internal nav, portal links, disclaimer
```

### Purpose of Root Configuration Files

- **`index.html`**: Defines the page title (`Krishi Mitra – Cooperative Assistance Companion`), Open Graph/Twitter metadata, and loads five Google Fonts: `Fraunces` (display headings), `Plus Jakarta Sans` (body UI), `IBM Plex Mono` (reference IDs, URLs, numeric badges), `Noto Sans Kannada`, and `Noto Sans Devanagari`.
- **`vite.config.ts`**: Configures React, Tailwind CSS v4, `@` path aliasing, `react`/`react-dom` deduplication, pre-bundled deps (`react`, `react-dom`, `react-dom/client`, `lucide-react`), and a custom `copy-unbundled-src-assets` plugin that copies `src/assets` into `dist/src/assets` after `vite build` so root-relative `/src/assets/images/...` paths keep resolving in production.
- **`tsconfig.json`**: Targets `ES2022` with `moduleResolution: "bundler"`, `jsx: "react-jsx"`, `isolatedModules: true`, `allowImportingTsExtensions: true`, and `noEmit: true`.

---

## End-to-End Application Flow

### 1. App Startup & Hydration Flow

1. Browser loads `/` from `server.ts` (transformed on the fly by Vite in development, or served from `dist/index.html` in production).
2. `src/main.tsx` mounts `<App />` into `#root`.
3. `App.tsx` initializes state from `window.localStorage`:
   - `language` (defaults to `'en'`)
   - `messages` (defaults to a localized greeting message)
   - `grievances` (defaults to `[]`)
   - `profile` (defaults to `{ fullName: '', state: 'Karnataka', district: '', societyName: '' }`)
4. Any subsequent change to those four state values is automatically persisted back to `localStorage` via `useEffect` hooks.
5. `activeView` starts on `'home'`.

### 2. Navigation & Cross-View Transitions

Users can move around via `Navbar`, `Footer`, `HomeView` CTA/topic cards, `SchemesView` buttons, or `ProfileDrawer`:

- **Clicking a Quick Topic card on Home**:
  - Topics 1–5 (`laws`, `schemes`, `pmfby`, `pacs`, `finance`) switch to `chat`, set `activeTopic`, and immediately send that topic's localized `starterPrompt` to `/api/chat`.
  - Topic 6 (`grievance`) switches straight to `grievance`.
- **Clicking "Ask Assistant" on a Scheme card** (on Home or Schemes view):
  - Switches to `chat`, sets `activeTopic` to the scheme name, and sends the scheme's localized `askPrompt`.
- **Switching Language** (from `Navbar`, `ChatWorkspace`, or `ProfileDrawer`):
  - Updates `language` globally across all UI labels, suggested prompts, scheme descriptions, resources, and future AI replies.
  - **Preserves existing chat history**—only the initial greeting bubble (`isGreeting: true`) is re-translated in place.
  - Stops any active speech recognition or text-to-speech session so voice settings stay synchronized.

### 3. AI Chat Request Lifecycle

```mermaid
sequenceDiagram
    actor User
    participant UI as ChatWorkspace.tsx
    participant App as App.tsx
    participant API as Express (/api/chat)
    participant AI as Gemini API (gemini-3.5-flash-lite)

    User->>UI: Type / speak prompt or click suggested question
    UI->>App: onSendMessage(text)
    App->>App: Append user message & set isLoading = true
    App->>API: POST /api/chat { language, topic, messages (non-greeting) }
    API->>API: Validate key, sanitize last 12 messages (max 2,000 chars each)
    API->>API: Build localized system instruction + input blocks
    API->>AI: interactions.create(model, tools: google_search, maxRetries: 0)
    alt Grounded call succeeds
        AI-->>API: output_text + step url_citation annotations
        API->>API: extractSources() (up to 5 unique HTTP/S links)
    else Grounded call returns 400 or 429
        AI-->>API: Error 400 / 429
        API->>AI: Fallback interactions.create(no tools)
        AI-->>API: output_text
        API->>API: inferRelatedPortals() (up to 3 official portals)
    end
    API-->>App: 200 JSON { reply, sources, grounded, language }
    App->>App: Append assistant message & persist last 60 to localStorage
    UI->>UI: Render formatted reply + source links + Listen/Copy controls
```

### 4. Error & Retry Flow in Chat

- If `/api/chat` returns a non-OK status or empty reply, `App.tsx` saves the prompt text in `lastFailedPrompt` and appends a red-bordered error bubble.
- Clicking **Retry** removes the error bubble and the trailing duplicate user message, then cleanly re-sends `lastFailedPrompt`.

### 5. Grievance Submission Flow

1. User navigates to `grievance`. `fullName`, `state`, `district`, and `societyName` auto-populate from saved `profile` if empty.
2. Selecting a `state` resets `district` and loads that state's district list from `STATES_AND_DISTRICTS`.
3. Optional file input validates size (`≤ 5 MB`) and accepted types (`.pdf`, `.jpg`, `.jpeg`, `.png`). Only filename and size metadata are kept.
4. On submit, `validate()` checks:
   - Non-empty full name, society name, state, and district
   - 10-digit Indian mobile number matching `/^[6-9]\d{9}$/`
   - Description length of at least 20 characters
5. A `GrievanceRecord` is generated with ID format `SHK-<YEAR>-<6 chars>` (using unambiguous characters `ABCDEFGHJKLMNPQRSTUVWXYZ23456789`), timestamped in `en-IN` locale, prepended to `grievances` state (persisted to `localStorage`), and displayed in a confirmation card with a copy-reference button.

---

## Component-by-Component Breakdown

### `src/App.tsx`
Central application container and state orchestrator:
- Holds `language`, `activeView`, `profileOpen`, `activeTopic`, `messages`, `grievances`, `profile`, `isLoading`, and `lastFailedPrompt`.
- Synchronizes `language`, `messages` (last 60), `grievances`, and `profile` with `localStorage`.
- Implements `sendMessage()`, `handleRetryLast()`, `handleClearChat()`, `handleLoadSampleConversation()`, `handleStartChatWithPrompt()`, `handleLanguageChange()`, `handleAddGrievance()`, and `handleDeleteGrievance()`.
- Renders the persistent chrome (`Navbar`, `Footer`, `ProfileDrawer`) and conditionally mounts the active view inside `<main>`.

### `src/components/Navbar.tsx`
Sticky top navigation bar (`h-16`) organized into three zones:
- **Left (Brand lockup):** Circular assistant avatar + `Krishi Mitra` display wordmark; clicking returns to `home`.
- **Center (Primary links on `md+`):** Single-line buttons for Home, Assistant, Schemes, Grievance, and Resources with a green underline indicator for the active view.
- **Right (Controls):** Native `<select>` language switcher (`English`, `ಕನ್ನಡ`, `हिन्दी`), Profile drawer icon button, and mobile menu toggle (`< md`) that opens a slide-down vertical nav drawer.

### `src/components/HomeView.tsx`
Main landing page composed of five vertical sections:
1. **Hero Section:** Asymmetric two-column layout with kicker, display headline, subtitle, "Start Chat" and "File Grievance" CTAs, trust line, and cooperative field photograph (with icon fallback if image load fails).
2. **Six Quick Assistance Cards:** Numbered (`01`–`06`) 3-column grid covering cooperative laws, schemes, PMFBY, PACS, financial literacy, and grievances.
3. **Featured Schemes Preview:** Displays the first 2 schemes (`PMFBY` and `Computerization of PACS`) with banner photos, department label, summary, "Ask Assistant" button, and official portal link, plus a "View All" button to `schemes`.
4. **Grievance Redressal Teaser:** Card explaining the prototype grievance tracker, demo notice, live count of locally logged grievances, and CTA button.
5. **Official Resources List:** Clean hairline-divided list of all 5 government portals with external links and a "View All" button to `resources`.

### `src/components/ChatWorkspace.tsx`
Split-pane conversational interface (`340px` sidebar + fluid main chat pane on `lg+`, collapsible prompt panel on mobile):
- **Sidebar:**
  - Header showing filtered prompt count and walkthrough count.
  - **5 Sample Walkthrough Conversations:** Clicking any loads a complete localized Q&A example marked with a sample tag (great for first-time users).
  - **Category Filter Pills:** `All`, `Laws`, `PACS`, `PMFBY`, `Loans`, `Schemes`, `Grievance`.
  - **28 Suggested Questions:** Clicking immediately submits the localized prompt.
- **Chat Header:** Assistant avatar, name, role, active topic breadcrumb, inline language toggle pills (`sm+`), mobile prompts button, and two-step Clear Chat confirmation.
- **Message Feed:** Dotted subtle wallpaper (`chat-wallpaper`), distinct styling for user bubbles (deep forest green) vs. assistant/error bubbles, optional sample tag, `MessageContent` renderer, grounded/inferred source links, timestamp, **Listen / Stop** TTS button, **Copy** button, and **Retry** button on error bubbles. Displays a pulsing 3-line skeleton loader while waiting for the API.
- **Voice Notice Bar:** Appears while listening via microphone or when speech recognition is unsupported/errors.
- **Composer:** Microphone toggle button (Web Speech API with interim results), auto-labeled `<textarea>` (`Enter` submits, `Shift+Enter` adds newline), Send button, and active voice language hint + disclaimer.

### `src/components/MessageContent.tsx`
Safe, zero-dependency formatter for chat message text (no `dangerouslySetInnerHTML`):
- Groups consecutive bullet lines (`-`, `*`, `•`) into `<ul>` lists.
- Groups consecutive numbered lines (`1. `) into `<ol>` lists.
- Parses inline `**bold**` spans into `<strong>` elements.
- Auto-links `http://` and `https://` URLs as safe `target="_blank" rel="noopener noreferrer"` anchors, stripping trailing punctuation cleanly.

### `src/components/SchemesView.tsx`
Full two-column grid showcasing all 4 schemes (`FEATURED_SCHEMES`). Each card displays the department, scheme title, summary, structured `<dl>` list for **Eligibility** (`whoCanApply`) and **How to Apply** (`keySteps`), an "Ask Assistant" button that opens `chat` with a pre-filled question, and an external official portal link.

### `src/components/GrievanceSection.tsx`
Two-column page pairing the grievance form with escalation guidance and local history:
- **Left Column:**
  - **Form View:** Inputs for Full Name, 10-digit Mobile (digits-only filter), cascading State/District selects, Society Name, Category select (7 categories), Description textarea, and styled File Attachment picker (`≤ 5 MB`, PDF/JPG/PNG). Inline validation error messages appear under each field.
  - **Confirmation View:** Shown after submission with success icon, mono-spaced `SHK-YYYY-XXXXXX` reference ID + Copy button, summary `<dl>`, and "Submit Another" button.
- **Right Column:**
  - **Official Escalation Route:** Ordered steps reminding users how to file real complaints (society committee, RCS, CPGRAMS, bank/insurance officer).
  - **Saved Demo History:** Lists locally logged records with category, society, district, timestamp, and per-item delete button.

### `src/components/ResourcesView.tsx`
Responsive 2-column grid displaying numbered cards (`01`–`05`) for all 5 official portals in `OFFICIAL_RESOURCES`, each with organization label, title, description, monospace display URL, and external "Visit Portal" button.

### `src/components/ProfileDrawer.tsx`
Accessible slide-over modal drawer (`role="dialog"`, `aria-modal="true"`) anchored to the right edge with a backdrop click-to-close overlay:
- Form for Preferred Language, Full Name, cascading State/District, and Cooperative Society Name.
- Displays a transient "Saved" confirmation inline on submit.
- Shows up to 5 most recent locally logged grievances with a shortcut link to the full `grievance` view.

### `src/components/Footer.tsx`
Three-column hairline-bordered footer with brand description, helpline note, internal navigation links, external official portal links, disclaimer title/body, and copyright notice.

---

## Data & Localization Layer

### `src/types.ts`
Defines all shared contracts: `Language`, `ViewId`, `LocalizedText`, `SourceCitation`, `ChatMessage`, `QuickTopic`, `SampleQuestion`, `SampleConversation`, `SchemeItem`, `ResourceItem`, `GrievanceCategory`, `GrievanceRecord`, and `UserProfile`.

### `src/data/content.ts`
Central static dataset (all user-facing strings localized in `en`, `kn`, and `hi`):
- **`ASSETS`:** 4 image paths under `/src/assets/images/`.
- **`QUICK_TOPICS` (6):** `laws`, `schemes`, `pmfby`, `pacs`, `finance`, `grievance`.
- **`SAMPLE_QUESTIONS` (28):**
  - `laws`: 5 · `pacs`: 5 · `pmfby`: 5 · `loans`: 5 · `schemes`: 4 · `grievance`: 4
- **`SAMPLE_CONVERSATIONS` (5):** 2-turn walkthroughs on Cooperative Membership, PACS Services, How PMFBY Works, Checking Insurance Claims, and Raising a Complaint.
- **`FEATURED_SCHEMES` (4):**
  1. Pradhan Mantri Fasal Bima Yojana (`pmfby.gov.in`)
  2. Computerization of PACS (`cooperation.gov.in`)
  3. Model Bye-Laws for Multipurpose PACS (`cooperation.gov.in`)
  4. Kisan Credit Card (`nabard.org`)
- **`OFFICIAL_RESOURCES` (5):** Ministry of Cooperation, National Portal of India, PMFBY, NABARD, and Digital India.
- **`STATES_AND_DISTRICTS` (10 states):** Karnataka (31 districts), Maharashtra (9), Kerala (8), Andhra Pradesh (7), Telangana (7), Tamil Nadu (7), Uttar Pradesh (7), Madhya Pradesh (7), Gujarat (7), and Rajasthan (7).

### `src/data/translations.ts`
- **`LANGUAGE_OPTIONS`:** Maps `en` (`en-IN`), `kn` (`kn-IN`), and `hi` (`hi-IN`) to display labels and Web Speech API locale codes.
- **`UI_STRINGS`:** Complete strongly-typed (`UIStrings`) dictionary for every label, heading, button, placeholder, validation error, toast, and disclaimer across all three languages.
- **`pickText(value, language)`:** Helper returning the localized string for the active language.

---

## Backend Server & API Reference

Implemented in [`server.ts`](server.ts). Runs on `Number(process.env.PORT) || 3000`, accepts JSON payloads up to `1mb`.

### `GET /api/health`
Reports server health and whether `GEMINI_API_KEY` is present in the environment.

**Response (`200 OK`):**
```json
{
  "status": "ok",
  "configured": true
}
```

### `POST /api/chat`
Processes a chat turn and returns an AI-generated reply plus official references.

**Request Body:**
```json
{
  "language": "en",
  "topic": "PMFBY Crop Insurance",
  "messages": [
    { "role": "user", "content": "How do I apply for PMFBY?" }
  ]
}
```

**Input Validation & Sanitization:**
- Rejects with `503` if `GEMINI_API_KEY` is missing.
- `language` defaults to `'en'` unless `'kn'` or `'hi'`.
- `topic` is optional and truncated to 120 characters.
- `messages` keeps only valid `user`/`assistant` objects with non-empty text, keeps the **last 12 messages**, trims and caps each message at **2,000 characters**, and requires the final message to have `role: 'user'`.
- Single-message calls pass a plain string as `input`; multi-turn calls convert messages into `{ type: 'user_input' | 'model_output', content: [{ type: 'text', text }] }` blocks.

**Success Response (`200 OK`):**
```json
{
  "reply": "To apply for PMFBY...",
  "sources": [
    { "title": "PMFBY Crop Insurance Portal", "url": "https://pmfby.gov.in/" }
  ],
  "grounded": false,
  "language": "en"
}
```

**Error Codes:**

| HTTP Status | `code` | Meaning |
| --- | --- | --- |
| `400` | `INVALID_INPUT` | Missing or empty `messages` array |
| `400` | `INVALID_MESSAGES` | No valid messages or last message is not from `user` |
| `403` | `API_KEY_INVALID` | Upstream returned `401`/`403`, `API_KEY_INVALID`, or `PERMISSION_DENIED` |
| `429` | `RATE_LIMITED` | Upstream rate limit or `RESOURCE_EXHAUSTED` on the model call itself |
| `502` | `EMPTY_RESPONSE` | Gemini returned an empty `output_text` |
| `502` | `UPSTREAM_ERROR` | Other upstream API failure |
| `503` | `MISSING_API_KEY` | `GEMINI_API_KEY` environment variable is not set |

---

## Gemini AI Integration & Grounding Fallback

`server.ts` initializes `@google/genai` with `process.env.GEMINI_API_KEY` and calls `ai.interactions.create()` with `store: false` (no server-side conversation storage) and a strict domain-specific system instruction built by `buildSystemInstruction(language, topic)`:

- Forces replies in the selected language (`en`, `kn`, or `hi`) even if the user writes in English while Kannada or Hindi is selected.
- Keeps tone warm, plain-language, concise (~120–260 words unless step-by-step detail is needed), structured with short paragraphs/lists, and **no emojis**.
- Enforces factual integrity: never invent legal section numbers, subsidy percentages, interest rates, or claim deadlines; advise verifying state-specific rules with the local PACS Secretary, Registrar of Cooperative Societies (RCS), District Agriculture Officer, or official portals.
- Clarifies that official grievances must go through formal authorities rather than a demo form.

### Grounding & Fast Fallback Strategy
1. **Primary call:** Sends `model: 'gemini-3.5-flash-lite'` with `tools: [{ type: 'google_search' }]` and `{ maxRetries: 0 }`.
   - Setting `maxRetries: 0` prevents the SDK from hanging on repeated exponential-backoff retries when search-tool quota returns `429`.
2. **Fallback call:** If the primary call fails with status `400` (tool rejected) or `429` (search quota exceeded), `server.ts` immediately retries `gemini-3.5-flash-lite` **without** tools. Any auth error or true model quota error still propagates from this call.
3. **Citation resolution:**
   - When grounded, `extractSources()` scans `interaction.steps` for `url_citation` annotations and returns up to **5 unique** HTTP(S) links.
   - When ungrounded (or if no annotations are returned), `inferRelatedPortals()` keyword-matches the user prompt and reply against English, Kannada, and Hindi terms to attach up to **3 relevant official government portals**.

---

## Client-Side Persistence (`localStorage`)

All user state is stored locally in the browser under versioned keys:

| Key | Type | Notes |
| --- | --- | --- |
| `sahakar_language_v1` | `'en' \| 'kn' \| 'hi'` | Restores selected UI and chat language |
| `sahakar_messages_v1` | `ChatMessage[]` | Stores chat history, capped to the **last 60 messages** |
| `sahakar_grievances_v1` | `GrievanceRecord[]` | Stores prototype grievance records (newest first) |
| `sahakar_profile_v1` | `UserProfile` | Stores name, state, district, and society name for form pre-fill |

Clearing browser site data resets all four keys cleanly.

---

## Design System, Typography & Accessibility

Defined in [`src/index.css`](src/index.css) using Tailwind CSS v4 `@theme` tokens:

- **Palette:** Calm agricultural editorial palette — warm off-white canvas (`#F6F7F4`), crisp white cards (`#FFFFFF`), muted surface (`#EEF1EC`), hairline borders (`#DCE1DA`), deep ink text (`#161D17` / `#4B564D` / `#667168`), and forest green primary accent (`#14532D`, hover `#0F4223`, soft tint `#E8F0EA`).
- **Typography:**
  - Headings (`.font-display`): `Fraunces` with `Noto Sans Kannada` and `Noto Sans Devanagari` fallbacks, plus `text-wrap: balance`.
  - Body UI (`--font-sans`): `Plus Jakarta Sans` with Indic fallbacks.
  - IDs / URLs / counters (`--font-mono`): `IBM Plex Mono` paired with `.tabular-nums`.
- **Accessibility & Motion:**
  - Clear `:focus-visible` green outline rings across interactive controls.
  - Minimum ~40–44px touch targets on navigation, composer, and list buttons.
  - Screen-reader labels (`sr-only`), `aria-live="polite"` on the chat loading skeleton, `aria-modal="true"` on the profile drawer, and `role="status"` on voice feedback.
  - Respects `@media (prefers-reduced-motion: reduce)` by collapsing animations and transitions.

---

## Setup, Configuration & Running Locally

### Prerequisites
- **Node.js** `>= 20` (tested on Node `v26.13.1`)
- A valid **Google AI Studio (Gemini) API key** (modern keys typically start with `AQ.`)

### 1. Install Dependencies
```powershell
npm install
```

### 2. Configure Environment Variables
Create a `.env` file in the project root (based on `.env.example`):

```env
GEMINI_API_KEY="YOUR_GEMINI_API_KEY"
APP_URL="http://localhost:3000"
```

Optional:
- `PORT` — server port (defaults to `3000`)
- `DISABLE_HMR` — set to `true` to disable Vite HMR

> **Note:** Restart `npm run dev` whenever you edit `.env`, because `dotenv/config` reads it only at server startup.

### 3. Run the Development Server
```powershell
npm run dev
```

When you see:
```text
Krishi Mitra server listening on http://localhost:3000
```
Open **http://localhost:3000** in your browser. (On Windows, use `localhost:3000` or `127.0.0.1:3000` rather than `0.0.0.0:3000`.)

### Available npm Scripts

| Script | Command | Purpose |
| --- | --- | --- |
| `npm run dev` | `tsx server.ts` | Starts Express + Vite middleware dev server with HMR |
| `npm run build` | `vite build` | Builds frontend bundle to `dist/` and copies `src/assets/` |
| `npm run preview` | `vite preview` | Previews built frontend only (no `/api/*` backend) |
| `npm run start` | `node server.ts` | Runs `server.ts` directly with Node (set `NODE_ENV=production` to serve `dist/`) |
| `npm run lint` | `tsc --noEmit` | Runs TypeScript type-checking |
| `npm run clean` | `rm -rf dist server.js` | Removes build output artifacts |

---

## Build & Production Notes

To build and serve the production bundle from the same Express server:

```powershell
npm run build
$env:NODE_ENV="production"
npm run start
```

- When `NODE_ENV === 'production'`, `server.ts` serves static assets from `dist/` and falls back to `dist/index.html` for all non-API routes.
- Because `vite.config.ts` runs `copy-unbundled-src-assets` in `closeBundle`, the images referenced at `/src/assets/images/...` are available inside `dist/src/assets/images/...`.

---

## Prototype Limitations & Notes

- **Demo Grievance Submission:** Submitting a grievance does **not** file a complaint with any government department or send data to the server. Records are stored only in `localStorage` with status `'Logged (Prototype Demo)'`.
- **File Attachment Metadata Only:** Selected attachments in the grievance form are validated locally (`≤ 5 MB`, PDF/JPG/PNG) and only the filename and byte size are saved—the file itself is never uploaded.
- **No URL Routing:** Switching between `home`, `chat`, `schemes`, `grievance`, and `resources` updates React state without changing the browser URL, so refreshing the page always returns to `home`.
- **Google Search Grounding Quota:** On API keys/plans without search grounding quota, `POST /api/chat` falls back automatically to ungrounded `gemini-3.5-flash-lite` replies (`grounded: false`) with keyword-matched official portal links. Grounding resumes automatically if quota becomes available.
- **Browser Voice Support:** Voice input relies on the browser's `SpeechRecognition` / `webkitSpeechRecognition` implementation (best supported in Chromium-based browsers). Text-to-speech (`speechSynthesis`) depends on OS/browser voices installed for `en-IN`, `kn-IN`, and `hi-IN`.
- **Informational Use Only:** All AI responses and static content are educational guidance. Always verify state-specific cooperative rules, loan rates, subsidy amounts, and PMFBY deadlines with official portals or local authorities.
