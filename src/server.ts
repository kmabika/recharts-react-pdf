import express from "express";
import cors from "cors";
import { createPdf } from "./pdf.service";

const app: express.Application = express();
const PORT = 4000;

app.use(cors());
app.use(express.json());

app.post("/generate/sample", async (req, res) => {
  try {
    const pdfBuffer = await createPdf();

    res.setHeader("Content-Type", "application/pdf");
    res.setHeader(
      "Content-Disposition",
      'attachment; filename="sample-report.pdf"',
    );
    res.send(pdfBuffer);
  } catch (error) {
    console.error("Error generating sample alarm report:", error);
    res.status(500).json({
      error: "Failed to generate alarm report",
      message: error instanceof Error ? error.message : "Unknown error",
    });
  }
});

// Error handling middleware
app.use(
  (
    err: Error,
    req: express.Request,
    res: express.Response,
    next: express.NextFunction,
  ) => {
    console.error("Unhandled error:", err);
    res.status(500).json({
      error: "Internal server error",
      message: err.message,
    });
  },
);

// Start server
app.listen(PORT, () => {
  console.log(`🚀 PDF Generator Server running on http://localhost:${PORT}`);
  console.log(`💚 Health check: http://localhost:${PORT}/health`);
});

export default app;
