import { processReceipt } from "../services/receiptExtract.service.js";
import { validateFile } from "../utils/validators.js";

export const uploadReceipt = async (req, res) => {
  try {
    validateFile(req.file);

    const result = await processReceipt(req.file.path);

    if (result.success) {
      res.json({
        success: true,
        message: "Receipt processed successfully",
        data: result.data,
      });
    } else {
      res.status(400).json({
        success: false,
        error: result.error,
      });
    }
  } catch (error) {
    console.error("Upload controller error:", error);
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};
