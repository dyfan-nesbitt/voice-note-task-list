import { Router } from "express";
import multer from "multer";
import path from "path";
import fs from "fs/promises";
import { transcribeAudio } from "../services/transcribeAudio";
import { extractTasks } from "../services/extractTasks";

const router = Router();

const storage = multer.diskStorage({
  destination: "uploads/",
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname) || ".m4a";
    const baseName = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
    cb(null, `${baseName}${ext}`);
  },
});

const upload = multer({ storage });

router.post("/", upload.single("audio"), async (req, res) => {
  console.log("POST /api/process-audio hit");
  console.log("Uploaded file:", req.file);

  if (!req.file) {
    return res.status(400).json({
      error: "No audio file uploaded.",
    });
  }

  try {
    const transcript = await transcribeAudio(req.file.path);

    if (!transcript.trim()) {
      return res.json({
        transcript,
        tasks: [],
      });
    }

    const tasks = await extractTasks(transcript);

    return res.json({
      transcript,
      tasks,
    }); 
  } catch (error) {
    console.error("Audio processing failed:", error);

    return res.status(500).json({
      error: "Failed to process audio.",
    });
  } finally {
    try {
      await fs.unlink(req.file.path);
    } catch (cleanupError) {
      console.error("Failed to delete uploaded file:", cleanupError);
    }
  }
});

export default router;