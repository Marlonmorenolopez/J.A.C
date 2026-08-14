import express from "express";
import path from "path";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT) || 3000;

  app.use(express.json());

  // Health check API
  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok", name: "Villas de Granada - Portal Comunitario", location: "Bogotá, Colombia" });
  });

  // AI Concierge Endpoint using Gemini API
  app.post("/api/concierge", async (req, res) => {
    try {
      const { message, context } = req.body;
      const apiKey = process.env.GEMINI_API_KEY;

      if (!apiKey) {
        return res.status(500).json({
          error: "GEMINI_API_KEY no está configurado en el servidor."
        });
      }

      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          }
        }
      });

      const systemInstruction = `Eres "Granada AI Concierge", el asistente inteligente oficial de la comunidad de Villas de Granada (Engativá, Bogotá, Colombia).
Tus objetivos principales son orientar a los vecinos y visitantes sobre:
1. Salón Comunal Villas de Granada: Ubicación en Calle 78 #111-51, reservas, horarios, reglamento, aforo y tarifas.
2. Directorio Comercial: Comercios locales de Villas de Granada (panaderías, supermercados, asaderos, droguerías, veterinarias, ferreterías, servicios).
3. Trámites y PQRS: Radicación de Peticiones, Quejas, Reclamos y Sugerencias, atención de la Junta de Acción Comunal (JAC), asambleas y transparencia.
4. Ubicación y Movilidad: Rutas SITP, proximidad al Portal de la 80, Av. Ciudad de Cali, Calle 80 y rutas alimentadoras.
5. Eventos y Notatón Comunal: Ferias de emprendimiento, mantenimiento de parques, recolección de basura y seguridad vecinal.

Responde siempre en español (o en inglés si el usuario escribe en inglés), de manera muy amable, clara, precisa, institucional y servicial (máximo 2 a 3 párrafos o puntos clave).`;

      const promptText = context 
        ? `Pregunta del usuario: ${message}\n\nContexto actual del usuario: ${JSON.stringify(context)}`
        : `Pregunta del usuario: ${message}`;

      const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: promptText,
        config: {
          systemInstruction,
          temperature: 0.7,
        }
      });

      const reply = response.text || "Hola, con gusto te ayudo con información sobre el Salón Comunal, comercios o trámites en Villas de Granada. ¿En qué te puedo colaborar hoy?";
      
      return res.json({ reply });
    } catch (err: any) {
      console.error("Error in AI Concierge:", err);
      return res.status(500).json({
        error: err.message || "Ocurrió un error inesperado al consultar el Granada AI Concierge."
      });
    }
  });

  // Vite middleware setup
  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[Villas de Granada] Servidor ejecutándose en http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start server:", err);
});
