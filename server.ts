import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, Type } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json({ limit: '100kb' }));

function getGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.post('/api/ai-assist', async (req, res) => {
  const rawLocation = typeof req.body?.location === 'string' ? req.body.location.trim() : '';
  const rawSituation = typeof req.body?.situation === 'string' ? req.body.situation.trim() : '';
  const rawCategory = typeof req.body?.category === 'string' ? req.body.category.trim() : '';

  if (!rawLocation || rawLocation.length > 120) {
    res.status(400).json({
      error: 'Please enter a valid Sri Lankan location (1 to 120 characters).',
    });
    return;
  }

  if (!rawSituation || rawSituation.length < 8 || rawSituation.length > 2000) {
    res.status(400).json({
      error: 'Please describe the current situation (8 to 2000 characters).',
    });
    return;
  }

  const ai = getGeminiClient();
  if (!ai) {
    res.status(503).json({
      error:
        'Gemini AI is currently unavailable because GEMINI_API_KEY is not configured in Settings > Secrets.',
    });
    return;
  }

  const systemInstruction = [
    'You are the FlashSupporter AI Preparedness Advisor supporting communities in Sri Lanka.',
    'Analyze the user-reported location and situation to suggest practical emergency supplies and safety precautions.',
    'STRICT SAFETY & ACCURACY RULES:',
    '1. NEVER invent live weather forecasts, real-time rainfall measurements, river water levels, or official alerts.',
    '2. NEVER claim to predict landslides, floods, or cyclones accurately.',
    '3. Clearly state in the disclaimer that this is AI-generated preparedness guidance, not an official disaster prediction or verified warning.',
    '4. Base all advice strictly on general disaster preparedness best practices and the situation described by the user.',
    '5. Include relevant Sri Lankan official emergency contacts when helpful: Disaster Management Centre (DMC) 117, Police 119, Fire & Rescue 110, Suwa Seriya Ambulance 1990, and National Building Research Organisation (NBRO) / Grama Niladhari for landslide guidance.',
    '6. Keep language clear, calm, practical, and beginner-friendly.',
  ].join('\n');

  const userPrompt = [
    `Location in Sri Lanka: ${rawLocation}`,
    rawCategory ? `Reported hazard context: ${rawCategory}` : '',
    `Situation description: ${rawSituation}`,
    'Provide structured preparedness guidance, suggested emergency supplies, safety precautions, Sri Lankan emergency contacts, and a clear disclaimer.',
  ]
    .filter(Boolean)
    .join('\n');

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: userPrompt,
      config: {
        systemInstruction,
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            situationAssessment: {
              type: Type.STRING,
              description:
                'A calm, objective summary of the reported situation and general preparedness focus without inventing live weather or predicting disasters.',
            },
            recommendedSupplies: {
              type: Type.ARRAY,
              description: 'List of 4 to 6 essential emergency supply recommendations.',
              items: {
                type: Type.OBJECT,
                properties: {
                  item: { type: Type.STRING, description: 'Supply item name.' },
                  category: {
                    type: Type.STRING,
                    description: 'Category such as Water, Food, Medical, Shelter, Lighting, or Hygiene.',
                  },
                  reason: {
                    type: Type.STRING,
                    description: 'Brief practical reason why this supply helps.',
                  },
                },
                required: ['item', 'category', 'reason'],
              },
            },
            safetyPrecautions: {
              type: Type.ARRAY,
              description: 'List of 4 to 6 immediate practical safety steps.',
              items: {
                type: Type.STRING,
              },
            },
            localContacts: {
              type: Type.ARRAY,
              description: 'Official Sri Lankan emergency hotlines or authorities to contact.',
              items: {
                type: Type.OBJECT,
                properties: {
                  service: { type: Type.STRING },
                  numberOrAction: { type: Type.STRING },
                },
                required: ['service', 'numberOrAction'],
              },
            },
            disclaimer: {
              type: Type.STRING,
              description:
                'Explicit statement that this is AI-generated guidance only, not an official warning or live weather/landslide prediction.',
            },
          },
          required: [
            'situationAssessment',
            'recommendedSupplies',
            'safetyPrecautions',
            'localContacts',
            'disclaimer',
          ],
        },
      },
    });

    const rawText = response.text?.trim();
    if (!rawText) {
      res.status(502).json({
        error: 'The AI service returned an empty response. Please try again.',
      });
      return;
    }

    const parsed = JSON.parse(rawText);
    res.json({
      location: rawLocation,
      generatedAt: new Date().toISOString(),
      guidance: parsed,
    });
  } catch (err: unknown) {
    const errorMessage = err instanceof Error ? err.message : 'Unexpected AI service error.';
    console.error('Gemini API error in /api/ai-assist:', errorMessage);
    const statusCode =
      errorMessage.includes('PERMISSION_DENIED') || errorMessage.includes('API_KEY_INVALID')
        ? 403
        : errorMessage.includes('RESOURCE_EXHAUSTED')
          ? 429
          : 500;
    res.status(statusCode).json({
      error:
        statusCode === 403
          ? 'Gemini API key appears invalid or lacks permission. Please verify it in Settings > Secrets.'
          : statusCode === 429
            ? 'AI request quota temporarily reached. Please wait a moment and try again.'
            : 'Unable to generate AI guidance right now. Please try again shortly.',
    });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('/{*splat}', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`FlashSupporter AI server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
