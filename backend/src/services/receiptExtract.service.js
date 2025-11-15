// services/receiptExtract.service.js
import { runOCR } from "./ocr.service.js";
import { generateSummary } from "./llm.service.js";
import { parseReceiptText } from "../utils/parser.js";
// ...existing code...
export const processReceipt = async (filePath) => {
  try {
    console.log("Starting receipt processing...");

    // Step 1: OCR
    const ocrText = await runOCR(filePath);
    console.log("OCR Text extracted:", ocrText.substring(0, 100) + "...");

    // Step 2: Parse with basic rules
    const parsedData = parseReceiptText(ocrText);
    const parsedExtracted = parsedData?.extracted || {};

    // Step 3: AI enhancement
    let finalData;
    try {
      const aiResult = await generateSummary(ocrText);
      // Merge rule-based parsed values with AI output; AI overrides parsed when present
      finalData = {
        ...parsedExtracted,
        ...(aiResult || {}),
      };
      console.log("AI enhancement successful");
    } catch (llmError) {
      console.warn(
        "LLM failed, using rule-based parsing:",
        llmError?.message ?? String(llmError)
      );
      finalData = {
        ...parsedExtracted,
        summary: `Receipt from ${
          parsedExtracted.vendor || "unknown vendor"
        } totaling $${parsedExtracted.total || "unknown"}.`,
      };
    }

    return {
      success: true,
      data: {
        ...finalData,
        rawText: ocrText,
        confidence:
          finalData?.total && finalData.total !== "unknown" ? "high" : "medium",
      },
    };
  } catch (error) {
    console.error("Receipt processing error:", error.message);
    return {
      success: false,
      error: error.message,
    };
  }
};
