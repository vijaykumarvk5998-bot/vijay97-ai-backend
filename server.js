import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { fal } from "@fal-ai/client";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json({ limit: "15mb" }));

if (!process.env.FAL_KEY) {
  console.warn("FAL_KEY is missing. Add it to .env before starting.");
} else {
  fal.config({ credentials: process.env.FAL_KEY });
}

app.get("/health", (_req, res) => res.json({ ok: true, app: "Vijay97 Enhance AI" }));

// Receives an image URL and sends it to fal's photo-restoration model.
// Keep FAL_KEY on the server; never put it in browser HTML/JavaScript.
app.post("/api/restore", async (req, res) => {
  try {
    const { image_url } = req.body ?? {};
    if (!process.env.FAL_KEY) return res.status(503).json({ error: "Server API key is not configured." });
    if (typeof image_url !== "string" || !/^https:\/\/.+/i.test(image_url)) {
      return res.status(400).json({ error: "Please provide a valid HTTPS image_url." });
    }

    const result = await fal.subscribe("fal-ai/image-apps-v2/photo-restoration", {
      input: {
        image_url,
        enhance_resolution: true,
        fix_colors: true,
        remove_scratches: true
      },
      logs: false
    });

    const output = result?.data?.images?.[0]?.url;
    if (!output) return res.status(502).json({ error: "AI model returned no image." });
    res.json({ ok: true, image_url: output, request_id: result.requestId ?? null });
  } catch (err) {
    console.error("AI restore failed:", err?.message ?? err);
    res.status(500).json({ error: "AI enhancement failed. Please try again." });
  }
});

const port = Number(process.env.PORT || 3000);
app.listen(port, () => console.log(`Vijay97 Enhance AI backend listening on ${port}`));
