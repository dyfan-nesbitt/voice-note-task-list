import "dotenv/config";
import express from "express";
import cors from "cors";
import processAudioRouter from "./routes/processAudio";

const app = express();
const PORT= 3001;

app.use(cors());
app.use(express.json());

app.get("/health", (_req, res) => {
    res.json({ ok: true });
});

app.use("/api/process-audio", processAudioRouter);

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server listening on http://localhost:${PORT}`);
});