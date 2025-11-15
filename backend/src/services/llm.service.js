// services/llm.service.js

// Named export for ESM
export const generateSummary = async (text) => {
  // Placeholder AI enhancement
  return {
    summary: `Receipt summary: ${text.substring(0, 100)}...`,
    total: "unknown", // optionally parse total if needed
    vendor: "unknown", // optionally parse vendor if needed
  };
};
