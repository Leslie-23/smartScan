// services/ocr.service.js
import fs from "fs";
import { hf } from "../config/hfClient.js";
import Tesseract from "tesseract.js";
// ...existing code...
export const runOCR = async (filePath) => {
  const imageBuffer = fs.readFileSync(filePath);
  const base64Image = imageBuffer.toString("base64");

  try {
    console.log("Attempting OCR with HuggingFace...");

    // Try multiple possible HF client methods for image -> text so code works
    // with different versions / capabilities of @huggingface/inference
    let result;
    const payload = `data:image/jpeg;base64,${base64Image}`;

    if (typeof hf.ocr === "function") {
      result = await hf.ocr({
        model: "microsoft/trocr-base-printed",
        inputs: payload,
      });
    } else if (typeof hf.imageToText === "function") {
      result = await hf.imageToText({
        model: "microsoft/trocr-base-printed",
        inputs: payload,
      });
    } else if (typeof hf.textGeneration === "function") {
      // last resort — some clients expose textGeneration; not ideal for OCR but try it
      result = await hf.textGeneration({
        model: "microsoft/trocr-base-printed",
        inputs: payload,
      });
    } else {
      console.warn(
        "No compatible HF OCR method found; falling back to Tesseract..."
      );
    }

    // Extract text from various possible HF response shapes
    let extractedText =
      result?.generated_text ||
      result?.text ||
      (Array.isArray(result) &&
        (result[0]?.generated_text || result[0]?.text)) ||
      "";

    if (!extractedText) {
      console.warn(
        "HF OCR failed or returned empty text, falling back to Tesseract..."
      );
      const {
        data: { text },
      } = await Tesseract.recognize(filePath, "eng");
      extractedText = text || "";
    }

    if (!extractedText.trim()) {
      throw new Error("No text could be extracted from the image.");
    }

    return extractedText.trim();
  } catch (err) {
    throw new Error(`OCR processing failed: ${err.message}`);
  } finally {
    // Cleanup file regardless of success or failure
    if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
  }
};
