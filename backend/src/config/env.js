import dotenv from "dotenv";
dotenv.config();

export const config = {
  port: process.env.PORT || 3001,
  hfApiKey: process.env.HF_API_KEY,
  nodeEnv: process.env.NODE_ENV || "development",
};

if (!config.hfApiKey) {
  console.warn("HF_API_KEY not found in environment variables");
}
