import { Router } from "express";

const router = Router();

router.post("/", (_req, res) => {
  console.log("POST /api/process-audio hit");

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