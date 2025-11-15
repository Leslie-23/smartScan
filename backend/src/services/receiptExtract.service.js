import { runOCR } from "./ocr.service.js";
import { generateSummary, generateMockSummary } from "./llm.service.js";

// Helper function to clean and validate data
const cleanReceiptData = (data) => {
  return {
    vendor: data.vendor || "Unknown Store",
    date: data.date || new Date().toISOString().split("T")[0],
    items: Array.isArray(data.items)
      ? data.items.map((item) => ({
          name: item.name || "Unnamed Item",
          price: item.price ? parseFloat(item.price) : null,
        }))
      : [
          {
            name: "Various Items",
            price: data.total ? parseFloat(data.total) : null,
          },
        ],
    subtotal: data.subtotal ? parseFloat(data.subtotal) : null,
    tax: data.tax ? parseFloat(data.tax) : null,
    total: data.total ? parseFloat(data.total) : null,
    summary: data.summary || `Receipt from ${data.vendor || "store"}`,
  };
};

export const processReceipt = async (filePath) => {
  try {
    console.log("🔄 Starting receipt processing...");

    // Step 1: OCR (with built-in fallbacks)
    const ocrText = await runOCR(filePath);

    if (!ocrText || ocrText.trim().length === 0) {
      throw new Error("No text could be extracted from the image.");
    }

    console.log("✅ Text extraction completed");

    // Step 2: Process with AI/summary
    console.log("🧠 Processing with AI...");
    const rawData = await generateMockSummary(ocrText);

    // Step 3: Clean and validate the data
    const cleanedData = cleanReceiptData(rawData);

    return {
      success: true,
      data: {
        ...cleanedData,
        rawText: ocrText,
        confidence: "high",
      },
    };
  } catch (error) {
    console.error("❌ Receipt processing error:", error.message);
    return {
      success: false,
      error: "Unable to process receipt. Please try a different image.",
    };
  }
};
