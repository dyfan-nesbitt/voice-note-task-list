import { Router } from "express";
import multer from "multer";

const router = Router();
const upload = multer({ dest: "uploads/" });

router.post("/", upload.single("audio"), (req, res) => {
  console.log("POST /api/process-audio hit");
  console.log("Uploaded file:", req.file);

  if (!req.file) {
    return res.status(400).json({
      error: "No audio file uploaded.",
    });
  }

  return res.json({
    transcript: "Mock transcript",
    tasks: [
        { task: "Book doctors appointment" },
        { task: "Clean the bathroom", time: "today" },
        { task: "Send email" },
    ]
  });
});

export default router;