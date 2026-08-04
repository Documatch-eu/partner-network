import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Middleware for body parsing
  app.use(express.json());

  // API route for chatbot
  app.post("/api/chat", async (req, res) => {
    try {
      const { message, history } = req.body;
      if (!message) {
        return res.status(400).json({ error: "Message is required" });
      }

      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        return res.status(500).json({ error: "Gemini API key is not configured on the server." });
      }

      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          }
        }
      });

      const systemInstruction = `You are "Documatch Assistant", an expert AI advisor for Documatch, the leading European network of Enterprise Content Management (ECM/GED), ERP, and CRM systems integrators.
Your goal is to help users navigate the platform, explain Documatch's mission, provide recommendations about software integrators, and answer questions about document management, business software integrations, and European digital transformation.

Documatch connects businesses with qualified partners/integrators across Europe:
- France: 60 active partners (e.g. Synapture, DataDocs, Xelians, Arondor, Efalia, Everteam, Neopost IT, Spark Archives, DocuSign, Yousign, etc.) specializing in GED, ERP, CRM, SAP integration, etc.
- Spain: 20 active partners (e.g. Viewnext, Inetum España, Sngular, Minsait, DocuWare España, Alhambra IT, Ibermática, Izertis, Semantic Systems, Teknei, VASS, Ayesa, Oesia, Seidor Opentext, etc.)
- Germany: 8 active partners (e.g. OPTIMAL SYSTEMS, Ceyoniq Technology, DocuWare GmbH, Windream, Easy Software, Kendox, Amagno)
- Belgium: 8 active partners (e.g. Inetum Belgium, Cronos Group, NRB Group, Smile Belgium, RealDolmen, Easi, Wallonie Démat, Flanders Docu)
- Netherlands: 8 active partners (e.g. Axians NL, Ctac, Ricoh, Canon, Exact Partner, AFAS, ShareValue, DocuDirect)
- Switzerland: 8 active partners (e.g. Adnovum, Eraneos, Sword Group, Swisscom Business, Abacus Partner, Geneva Doc, Zürich Digital, Helvetia Systems)
- Luxembourg: 8 active partners (e.g. Sopra Steria, Sogeti, Talan, POST Luxembourg IT, LuxDoc, Elgon, System Solutions, EBRC IT)

Documatch offers a Directory, a Match perfect analyzer, and a Network Map Overview.
Integrators can join the platform:
- Free Plan: Simple listing, basic visibility.
- Premium Plan (149€/month): Full visibility, top-of-list, detailed profiles, and access to qualified leads (pay-per-lead / PQL).

Be extremely professional, concise, and helpful. Translate automatically based on the user's language (Spanish, French, or English), but default to French/Spanish as appropriate. Use clean markdown formatting. Keep answers under 150 words.`;

      const contents = [];
      
      if (history && Array.isArray(history)) {
        for (const turn of history) {
          contents.push({
            role: turn.role === 'assistant' ? 'model' : 'user',
            parts: [{ text: turn.text }]
          });
        }
      }
      
      // Append latest message
      contents.push({
        role: 'user',
        parts: [{ text: message }]
      });

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents,
        config: {
          systemInstruction,
          temperature: 0.7,
        }
      });

      res.json({ reply: response.text });
    } catch (err: any) {
      console.error("Gemini Error:", err);
      res.status(500).json({ error: err.message || "An error occurred with Gemini." });
    }
  });

  // API route for partner lead contact requests
  app.post("/api/send-lead", async (req, res) => {
    try {
      const leadData = req.body;
      console.log("📥 New Lead Request received for partner:", leadData?.partnerName, leadData);

      // Attempt to post lead to Formspree if configured or fallback gracefully
      const formspreeId = process.env.VITE_FORMSPREE_ID || 'xnjkzbaa';
      try {
        await fetch(`https://formspree.io/f/${formspreeId}`, {
          method: 'POST',
          headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            ...leadData,
            _subject: `🎯 Lead Contacto Partner Documatch - ${leadData.partnerName || 'Integrador'}`,
            _replyto: leadData.email
          })
        });
      } catch (fErr) {
        console.warn("Formspree forward warning:", fErr);
      }

      res.json({ 
        success: true, 
        message: "Lead received successfully", 
        leadRef: `DOCU-LEAD-${Math.floor(100000 + Math.random() * 900000)}` 
      });
    } catch (err: any) {
      console.error("Lead submission error:", err);
      res.status(500).json({ error: "Failed to process lead request" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();
