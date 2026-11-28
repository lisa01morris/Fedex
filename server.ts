import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import { generateStateByStateCheckpoints } from './src/lib/routeGenerator.js';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-initialized Gemini AI client
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI | null {
  if (!aiClient && process.env.GEMINI_API_KEY) {
    try {
      aiClient = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    } catch (e) {
      console.error('Failed to initialize GoogleGenAI client:', e);
    }
  }
  return aiClient;
}

// Health check endpoint
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', time: new Date().toISOString() });
});

// AI Route Generator Endpoint
app.post('/api/ai/generate-route', async (req, res) => {
  try {
    const {
      origin,
      destination,
      trackingNumber = `NXG${Math.floor(100000000 + Math.random() * 900000000)}`,
      serviceType = 'FedEEXX Priority Air & Ground Express',
      packageDescription = 'Express Priority Parcel',
      senderName,
      receiverName
    } = req.body;

    if (!origin || !destination) {
      res.status(400).json({ error: 'Origin and destination are required' });
      return;
    }

    const ai = getGeminiClient();

    if (ai) {
      try {
        const prompt = `You are the lead AI Dispatch Director for FedEEXX Global Cargo & Logistics Network.
Your task is to calculate and generate a realistic, sequential, geographic checkpoint route for this shipment.

Shipment Details:
- Origin Facility / Address: "${origin}"
- Destination Address: "${destination}"
- Service Type: "${serviceType}"
- Package: "${packageDescription}"
- Sender: "${senderName || 'Origin Warehouse'}"
- Receiver: "${receiverName || 'Destination Consignee'}"

REQUIREMENTS:
1. READ both origin and destination carefully.
2. DYNAMICALLY arrange the exact physical facilities, regional sorting hubs, airports, and state hubs in TRUE geographic sequence from the origin toward the destination.
3. NEVER output a preset or generic route (e.g. DO NOT route through NY or RI unless the shipment actually travels through those states).
4. If the shipment is interstate (e.g. Texas to Illinois, or California to Florida, or Georgia to Washington), map the true highway/airway corridor crossing adjacent states or regional hubs in order.
5. If the shipment is international (e.g. Tokyo, London, Frankfurt, Dubai to USA), include the origin international air hub, international airway transit corridor, appropriate US Port of Entry (e.g. LAX for transpacific, JFK for transatlantic, ORD for central, MIA for south), followed by domestic interstate sorting toward the final destination address.
6. Provide between 5 to 9 chronological checkpoint scans.
   Statuses allowed: 'Shipment Created', 'Package Received', 'In Transit', 'Distribution Center', 'Out For Delivery', 'Delivered'.
   The first checkpoint must be 'Shipment Created' at the origin facility.
   The final checkpoints must be 'Out For Delivery' and 'Delivered' at the destination city/state.

Return ONLY a JSON object with this exact structure:
{
  "corridorName": "Descriptive name of the route corridor (e.g. 'Southwest to Great Lakes Freight Corridor')",
  "transitWaypoints": ["OriginCode", "State1", "State2", "DestCode"],
  "checkpoints": [
    {
      "status": "Shipment Created",
      "location": "Origin Facility Name, ST",
      "notes": "Shipping label created and manifests registered.",
      "hoursOffset": 0
    },
    {
      "status": "Package Received",
      "location": "Origin Facility Name, ST",
      "notes": "Departed origin facility into regional logistics network.",
      "hoursOffset": 3
    }
  ]
}`;

        // 4-second timeout promise to avoid hanging if network/rate-limited
        const timeoutPromise = new Promise<never>((_, reject) =>
          setTimeout(() => reject(new Error('AI generation timed out')), 4000)
        );

        const aiCall = ai.models.generateContent({
          model: 'gemini-3.8-flash',
          contents: prompt,
          config: {
            responseMimeType: 'application/json',
            temperature: 0.2
          }
        });

        const response = await Promise.race([aiCall, timeoutPromise]);

        if (response.text) {
          const parsed = JSON.parse(response.text);
          if (Array.isArray(parsed.checkpoints) && parsed.checkpoints.length > 0) {
            const baseDate = new Date(Date.now() - 36 * 60 * 60 * 1000);
            const updates = parsed.checkpoints.map((cp: any, idx: number) => {
              const scanTime = new Date(baseDate.getTime() + (cp.hoursOffset || idx * 4) * 60 * 60 * 1000);
              return {
                id: `scan-ai-${idx}-${Date.now()}`,
                shipment_id: trackingNumber,
                status: cp.status || 'In Transit',
                location: cp.location || origin,
                notes: cp.notes || 'Automated scan recorded in transit.',
                created_at: scanTime.toISOString().replace('T', ' ').substring(0, 16)
              };
            });

            res.json({
              success: true,
              source: 'gemini-ai',
              corridorName: parsed.corridorName || `${origin.split(',')[0]} ➔ ${destination.split(',')[0]} Corridor`,
              transitWaypoints: parsed.transitWaypoints || [],
              updates
            });
            return;
          }
        }
      } catch (geminiErr) {
        console.warn('Gemini AI generation attempt failed or timed out, applying local geographic solver:', geminiErr);
      }
    }

    // Dynamic Geographic Path Solver Fallback
    const localUpdates = generateStateByStateCheckpoints(origin, destination, trackingNumber, {
      serviceType
    });

    res.json({
      success: true,
      source: 'geographic-solver',
      corridorName: `${origin.split(',')[0]} ➔ ${destination.split(',')[0]} Transit Corridor`,
      updates: localUpdates
    });
  } catch (error: any) {
    console.error('Error in /api/ai/generate-route:', error);
    res.status(500).json({ error: error.message || 'Internal server error' });
  }
});

async function startServer() {
  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`FedEEXX server running on http://localhost:${PORT}`);
  });
}

startServer();
