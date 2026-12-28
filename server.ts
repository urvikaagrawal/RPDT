import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const app = express();

app.use(express.json({ limit: '1mb' }));

const apiKey = process.env.GEMINI_API_KEY;
const ai = new GoogleGenAI({
  apiKey: apiKey || '',
  httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
});

type SupportedLanguage = 'en' | 'kn' | 'hi';

type IncomingMessage = {
  role: 'user' | 'assistant';
  content: string;
};

type SourceCitation = {
  title: string;
  url: string;
};

const LANGUAGE_LABELS: Record<SupportedLanguage, string> = {
  en: 'English (simple, clear Indian English)',
  kn: 'Kannada (ಕನ್ನಡ — simple, everyday spoken/standard Kannada script, keeping official acronyms like PACS, PMFBY, NABARD, KCC readable alongside Kannada explanations)',
  hi: 'Hindi (हिन्दी — simple, clear Devanagari script, keeping official acronyms like PACS, PMFBY, NABARD, KCC readable alongside Hindi explanations)',
};

const OFFICIAL_PORTALS: SourceCitation[] = [
  { title: 'Ministry of Cooperation', url: 'https://cooperation.gov.in/' },
  { title: 'PMFBY Crop Insurance Portal', url: 'https://pmfby.gov.in/' },
  { title: 'NABARD', url: 'https://www.nabard.org/' },
  { title: 'National Portal of India', url: 'https://www.india.gov.in/' },
  { title: 'Digital India', url: 'https://www.digitalindia.gov.in/' },
];

function buildSystemInstruction(language: SupportedLanguage, topic?: string): string {
  const topicNote = topic ? `\nCurrent topic focus selected by the user: ${topic}.` : '';
  return [
    'You are Krishi Mitra, a trustworthy, calm, plain-language AI assistant helping farmers, cooperative society members, Primary Agricultural Credit Society (PACS) members, and rural citizens in India.',
    `Always reply in ${LANGUAGE_LABELS[language]}. Even if the user asks in English while Kannada or Hindi is selected, respond in the selected language unless they explicitly ask to translate.`,
    'Keep explanations simple, warm, practical, and easy to follow for people with limited digital literacy. Use short paragraphs and clear numbered steps or bullet points when listing actions or documents. Do not use emojis.',
    'Areas of guidance: cooperative society registration and governance, member rights and responsibilities, cooperative by-laws, PACS services, Ministry of Cooperation schemes, Pradhan Mantri Fasal Bima Yojana (PMFBY), crop insurance eligibility and claim steps, agricultural loans (including KCC), basic banking/financial literacy, and cooperative grievance redressal procedures.',
    'Strict factual integrity rules:',
    '- Prioritize verified official Indian government information (especially cooperation.gov.in, pmfby.gov.in, nabard.org, india.gov.in, digitalindia.gov.in, and Karnataka Cooperative Department portals when applicable).',
    '- Never invent legal section numbers, scheme eligibility thresholds, exact subsidy percentages, interest rates, claim deadlines, or government benefits that you are not certain about or that vary by state/season.',
    '- Whenever a rule, cutoff date, or loan/insurance term depends on the state Cooperative Societies Act, society by-laws, or notified seasonal circular, explicitly tell the user to confirm with their local PACS Secretary, the Assistant/Deputy Registrar of Cooperative Societies (RCS), District Agriculture Officer, or the official portal.',
    '- Keep answers concise (roughly 120–260 words unless step-by-step detail is needed) and end with a brief practical next step or official portal reference when helpful.',
    '- For grievance submissions, clarify that raising an official complaint requires contacting the society committee, Registrar of Cooperative Societies, CPGRAMS, or relevant bank/insurance grievance officer (not relying solely on a demo form).',
    topicNote,
  ]
    .filter(Boolean)
    .join('\n');
}

function extractSources(steps: unknown): SourceCitation[] {
  const seen = new Set<string>();
  const citations: SourceCitation[] = [];

  if (!Array.isArray(steps)) {
    return citations;
  }

  for (const step of steps) {
    if (
      step &&
      typeof step === 'object' &&
      'type' in step &&
      (step as { type?: string }).type === 'model_output' &&
      Array.isArray((step as { content?: unknown[] }).content)
    ) {
      const content = (step as { content: unknown[] }).content;
      for (const block of content) {
        if (
          block &&
          typeof block === 'object' &&
          'type' in block &&
          (block as Record<string, unknown>).type === 'text' &&
          'annotations' in block &&
          Array.isArray((block as Record<string, unknown>).annotations)
        ) {
          const annotations = (block as Record<string, unknown>).annotations as unknown[];
          for (const ann of annotations) {
            if (
              ann &&
              typeof ann === 'object' &&
              (ann as Record<string, unknown>).type === 'url_citation' &&
              typeof (ann as Record<string, unknown>).url === 'string'
            ) {
              const rawUrl = ((ann as Record<string, unknown>).url as string).trim();
              if (!rawUrl.startsWith('https://') && !rawUrl.startsWith('http://')) {
                continue;
              }
              if (seen.has(rawUrl)) {
                continue;
              }
              seen.add(rawUrl);
              const rawTitle = (ann as Record<string, unknown>).title;
              let fallbackTitle = rawUrl;
              try {
                fallbackTitle = new URL(rawUrl).hostname.replace(/^www\./, '');
              } catch {
                fallbackTitle = 'Official Source';
              }
              citations.push({
                title: (typeof rawTitle === 'string' && rawTitle.trim()) || fallbackTitle,
                url: rawUrl,
              });
            }
          }
        }
      }
    }
  }

  return citations.slice(0, 5);
}

function inferRelatedPortals(text: string): SourceCitation[] {
  const lower = text.toLowerCase();
  const matches: SourceCitation[] = [];
  if (lower.includes('pmfby') || lower.includes('insurance') || lower.includes('crop') || lower.includes('fasal') || lower.includes('ವಿಮೆ') || lower.includes('बीमा')) {
    matches.push(OFFICIAL_PORTALS[1]);
  }
  if (lower.includes('nabard') || lower.includes('kcc') || lower.includes('loan') || lower.includes('pacs') || lower.includes('ಸಾಲ') || lower.includes('ऋण')) {
    matches.push(OFFICIAL_PORTALS[2]);
  }
  if (lower.includes('cooperative') || lower.includes('sahakar') || lower.includes('society') || lower.includes('ministry') || lower.includes('ಸಹಕಾರ') || lower.includes('सहकारी')) {
    matches.push(OFFICIAL_PORTALS[0]);
  }
  if (lower.includes('digital') || lower.includes('portal') || lower.includes('online')) {
    matches.push(OFFICIAL_PORTALS[4]);
  }
  if (matches.length === 0) {
    matches.push(OFFICIAL_PORTALS[0], OFFICIAL_PORTALS[3]);
  }
  return matches.slice(0, 3);
}

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', configured: Boolean(process.env.GEMINI_API_KEY) });
});

app.post('/api/chat', async (req, res) => {
  if (!process.env.GEMINI_API_KEY) {
    res.status(503).json({
      error: 'The AI assistant service is not configured yet. Please check the API key setting in Settings > Secrets.',
      code: 'MISSING_API_KEY',
    });
    return;
  }

  const body = req.body as {
    messages?: unknown;
    language?: unknown;
    topic?: unknown;
  };

  if (!Array.isArray(body?.messages) || body.messages.length === 0) {
    res.status(400).json({ error: 'Please enter a message before sending.', code: 'INVALID_INPUT' });
    return;
  }

  const language: SupportedLanguage =
    body.language === 'kn' || body.language === 'hi' ? body.language : 'en';
  const topic = typeof body.topic === 'string' ? body.topic.slice(0, 120) : undefined;

  const sanitizedMessages: IncomingMessage[] = body.messages
    .filter(
      (msg): msg is IncomingMessage =>
        Boolean(msg) &&
        typeof msg === 'object' &&
        ((msg as { role?: string }).role === 'user' || (msg as { role?: string }).role === 'assistant') &&
        typeof (msg as { content?: string }).content === 'string' &&
        (msg as { content: string }).content.trim().length > 0,
    )
    .slice(-12)
    .map((msg) => ({
      role: msg.role,
      content: msg.content.trim().slice(0, 2000),
    }));

  if (sanitizedMessages.length === 0 || sanitizedMessages[sanitizedMessages.length - 1].role !== 'user') {
    res.status(400).json({ error: 'A valid user question is required.', code: 'INVALID_MESSAGES' });
    return;
  }

  const systemInstruction = buildSystemInstruction(language, topic);

  const inputBlocks =
    sanitizedMessages.length === 1
      ? sanitizedMessages[0].content
      : sanitizedMessages.map((msg) =>
          msg.role === 'user'
            ? { type: 'user_input' as const, content: [{ type: 'text' as const, text: msg.content }] }
            : { type: 'model_output' as const, content: [{ type: 'text' as const, text: msg.content }] },
        );

  try {
    let interaction;
    let usedGrounding = true;

    try {
      interaction = await ai.interactions.create(
        {
          model: 'gemini-3.5-flash-lite',
          input: inputBlocks,
          system_instruction: systemInstruction,
          tools: [{ type: 'google_search' }],
          store: false,
        },
        { maxRetries: 0 },
      );
    } catch (groundingErr: unknown) {
      const errStatus =
        groundingErr && typeof groundingErr === 'object' && 'status' in groundingErr
          ? Number((groundingErr as { status?: number }).status)
          : 0;
      // Fall back to ungrounded call if the google_search tool is rejected (400) or quota-limited (429).
      // Any auth or model quota error will still propagate from the ungrounded call below.
      if (errStatus === 400 || errStatus === 429) {
        usedGrounding = false;
        interaction = await ai.interactions.create({
          model: 'gemini-3.5-flash-lite',
          input: inputBlocks,
          system_instruction: systemInstruction,
          store: false,
        });
      } else {
        throw groundingErr;
      }
    }

    const reply = (interaction.output_text ?? '').trim();
    if (!reply) {
      res.status(502).json({
        error: 'The assistant returned an empty response. Please try rephrasing your question.',
        code: 'EMPTY_RESPONSE',
      });
      return;
    }

    const groundedSources = usedGrounding ? extractSources(interaction.steps) : [];
    const lastUserText = sanitizedMessages[sanitizedMessages.length - 1].content;
    const sources = groundedSources.length > 0 ? groundedSources : inferRelatedPortals(`${lastUserText} ${reply}`);

    res.json({
      reply,
      sources,
      grounded: groundedSources.length > 0,
      language,
    });
  } catch (err: unknown) {
    const status =
      err && typeof err === 'object' && 'status' in err
        ? Number((err as { status?: number }).status)
        : 500;
    const message =
      err && typeof err === 'object' && 'message' in err && typeof (err as { message?: string }).message === 'string'
        ? (err as { message: string }).message
        : 'Unable to reach the assistant right now.';

    console.error('Chat API error:', status, message);

    if (status === 403 || status === 401 || message.includes('API_KEY_INVALID') || message.includes('PERMISSION_DENIED')) {
      res.status(403).json({
        error: 'The configured API key was rejected. Please verify the key in Settings > Secrets.',
        code: 'API_KEY_INVALID',
      });
      return;
    }

    if (status === 429 || message.includes('RESOURCE_EXHAUSTED')) {
      res.status(429).json({
        error: 'Too many requests right now. Please wait a moment and try again.',
        code: 'RATE_LIMITED',
      });
      return;
    }

    res.status(502).json({
      error: 'Unable to generate an answer right now. Please try again shortly.',
      code: 'UPSTREAM_ERROR',
    });
  }
});

async function startServer() {
  const isProduction = process.env.NODE_ENV === 'production';

  if (isProduction) {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true, hmr: process.env.DISABLE_HMR !== 'true' },
      appType: 'spa',
    });
    app.use(vite.middlewares);

    app.use('*', async (req, res, next) => {
      if (req.originalUrl.startsWith('/api')) {
        next();
        return;
      }
      try {
        const indexPath = path.resolve(__dirname, 'index.html');
        if (!fs.existsSync(indexPath)) {
          next();
          return;
        }
        const rawHtml = fs.readFileSync(indexPath, 'utf-8');
        const transformed = await vite.transformIndexHtml(req.originalUrl, rawHtml);
        res.status(200).set({ 'Content-Type': 'text/html' }).end(transformed);
      } catch (e) {
        next(e);
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Krishi Mitra server listening on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
