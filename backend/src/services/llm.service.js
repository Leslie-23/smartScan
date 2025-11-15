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
// In your generateMockSummary function, ensure numbers are numbers:
export const generateMockSummary = (text) => {
  const lines = text.split("\n").filter((line) => line.trim());

  let vendor = "Retail Store";
  let date = new Date().toISOString().split("T")[0];
  const items = [];
  let total = 0;

  // Simple parsing
  lines.forEach((line) => {
    const cleanLine = line.trim();

    if (!vendor && lines.indexOf(line) === 0) {
      vendor = cleanLine;
    }

    if (cleanLine.startsWith("DATE:")) {
      date = cleanLine.replace("DATE:", "").trim();
    }

    const itemMatch = cleanLine.match(/(\d+x)?\s*(.+?)\s+\$(\d+\.\d{2})$/);
    if (itemMatch) {
      items.push({
        name: itemMatch[2].trim(),
        price: parseFloat(itemMatch[3]), // Ensure number
      });
    }

    if (cleanLine.includes("TOTAL:")) {
      const totalMatch = cleanLine.match(/\$(\d+\.\d{2})/);
      if (totalMatch) total = parseFloat(totalMatch[1]); // Ensure number
    }
  });

  return {
    vendor: vendor,
    date: date,
    items: items.length > 0 ? items : [{ name: "Various Items", price: total }],
    subtotal: parseFloat((total * 0.92).toFixed(2)), // Ensure number
    tax: parseFloat((total * 0.08).toFixed(2)), // Ensure number
    total: parseFloat(total.toFixed(2)), // Ensure number
    summary: `Receipt from ${vendor} with ${
      items.length
    } items totaling ${formatCurrency(total)}.`,
  };
};

// Add this helper function to the LLM service too
const formatCurrency = (value) => {
  if (value === null || value === undefined || isNaN(value)) {
    return "N/A";
  }
  return `$${parseFloat(value).toFixed(2)}`;
};
