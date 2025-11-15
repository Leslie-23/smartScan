// config/hfClient.js
import { HfInference } from "@huggingface/inference";
import { config } from "./env.js";

// Named export for ESM compatibility
export const hf = new HfInference(config.hfApiKey);
