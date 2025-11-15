import { HfInference } from "@huggingface/inference";
import { config } from "./env.js";

// Validate API key
if (!config.hfApiKey || config.hfApiKey === "your_huggingface_api_key_here") {
  console.log("🔧 Running in MOCK MODE - No valid HF API key found");
  console.log(
    "💡 To enable real AI: Get token from https://huggingface.co/settings/tokens"
  );
}

// Create HF client with new endpoint
export const hf = new HfInference(config.hfApiKey, {
  baseUrl: "https://router.huggingface.co/hf-inference",
});

// Test connection on startup
(async () => {
  if (config.hfApiKey && config.hfApiKey !== "your_huggingface_api_key_here") {
    try {
      await hf.imageToText({
        data: Buffer.from("test"),
        model: "microsoft/trocr-base-printed",
      });
      console.log("✅ HuggingFace API connected successfully");
    } catch (error) {
      console.log("❌ HuggingFace API failed:", error.message);
      console.log("🔧 Continuing with mock mode");
    }
  }
})();
