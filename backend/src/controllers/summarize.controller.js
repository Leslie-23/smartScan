import { generateSummary } from "../services/llm.service.js";
import { validateText } from "../utils/validators.js";

export const summarizeText = async (req, res) => {
  try {
    const { text } = req.body;

    validateText(text);

    const summary = await generateSummary(text);

    res.json({
      success: true,
      data: summary,
    });
  } catch (error) {
    console.error("Summarize controller error:", error);
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};
