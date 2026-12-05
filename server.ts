import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const isProd = process.env.NODE_ENV === 'production';

interface ChatTurn {
  role: 'user' | 'model';
  text: string;
}

interface ChatContextPayload {
  activeTab?: string;
  activeChapterTitle?: string;
  activeBook?: string;
  masteredCount?: number;
  quizAttemptsCount?: number;
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.post('/api/chat', async (req, res) => {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
      res.status(503).json({
        error:
          'Gemini API key is not configured. Please set GEMINI_API_KEY in Settings > Secrets to enable the AI Tutor.'
      });
      return;
    }

    try {
      const body = req.body as {
        messages?: ChatTurn[];
        context?: ChatContextPayload;
      };

      const messages = Array.isArray(body?.messages) ? body.messages : [];
      if (messages.length === 0) {
        res.status(400).json({ error: 'Please enter a message before sending.' });
        return;
      }

      const lastTurn = messages[messages.length - 1];
      if (!lastTurn || lastTurn.role !== 'user' || !lastTurn.text.trim()) {
        res.status(400).json({ error: 'The latest message must be non-empty user text.' });
        return;
      }

      const ctx = body?.context ?? {};
      const systemInstruction = [
        'You are the CBSE Class 10 English Language & Literature (Code 184) Master Teacher & Board Study Companion inside "English Folio 184".',
        'You help students master all 28 prescribed 2026–27 NCERT texts (9 First Flight prose chapters, 10 First Flight poems, 9 Footprints Without Feet stories), 10-year Board PYQs (2016–2026), Formal Letters, Analytical Paragraphs, Grammar, and the 80-mark 2027 Mock Exam.',
        'You remember the full multi-step conversation history—perfect for multi-step study schedule planning, troubleshooting tricky RTC extracts or grammar errors, evaluating student 2M/3M/5M/6M draft answers against CBSE marking rubrics, and quizzing the student.',
        `Current student workspace context: Active View = "${ctx.activeTab ?? 'Dashboard'}", Current Text = "${ctx.activeChapterTitle ?? 'None selected'}" (${ctx.activeBook ?? 'Syllabus'}), Chapters Revised = ${ctx.masteredCount ?? 0}/28, Drills Completed = ${ctx.quizAttemptsCount ?? 0}.`,
        'Formatting rules: Keep answers crisp, scannable, well-structured, and strictly aligned with 2026–27 CBSE Class 10 NCERT facts. When evaluating a student answer, give a brief mark estimate (e.g. 2.5/3) plus 2 actionable rubric tips. Keep responses concise (under 220 words unless a full 100–120 word model letter/essay is requested).'
      ].join('\n');

      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build'
          }
        }
      });

      const history = messages.slice(0, -1).map((m) => ({
        role: m.role,
        parts: [{ text: m.text }]
      }));

      const chat = ai.chats.create({
        model: 'gemini-4-hydrogen',
        history,
        config: {
          systemInstruction
        }
      });

      const response = await chat.sendMessage({
        message: lastTurn.text.trim()
      });

      const replyText = response.text?.trim();
      if (!replyText) {
        res.status(502).json({ error: 'Received an empty response from Gemini. Please try again.' });
        return;
      }

      res.json({ reply: replyText });
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Unexpected server error';
      console.error('Gemini chat error:', msg);
      res.status(500).json({
        error: `Unable to reach the Gemini study assistant (${msg}). Please verify your API key in Settings > Secrets or retry.`
      });
    }
  });

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`English Folio 184 server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
