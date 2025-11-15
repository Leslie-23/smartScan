export const parseReceiptText = (text) => {
  const lines = text.split("\n").filter((line) => line.trim().length > 0);

  // Simple parsing logic - in production you'd want more sophisticated parsing
  const items = [];
  let total = null;
  let vendor = null;
  let date = null;
  let tax = null;

  lines.forEach((line) => {
    const lowerLine = line.toLowerCase();

    // Extract total
    if (
      !total &&
      (lowerLine.includes("total") || lowerLine.includes("amount"))
    ) {
      const amountMatch = line.match(/(\d+\.\d{2})/);
      if (amountMatch) total = parseFloat(amountMatch[1]);
    }

    // Extract tax
    if (!tax && lowerLine.includes("tax")) {
      const taxMatch = line.match(/(\d+\.\d{2})/);
      if (taxMatch) tax = parseFloat(taxMatch[1]);
    }

    // Extract vendor (usually first line)
    if (!vendor && lines.indexOf(line) === 0) {
      vendor = line.trim();
    }

    // Extract items (lines that look like item prices)
    const itemMatch = line.match(/(.+?)\s+(\d+\.\d{2})$/);
    if (
      itemMatch &&
      !lowerLine.includes("total") &&
      !lowerLine.includes("tax") &&
      !lowerLine.includes("subtotal")
    ) {
      items.push({
        name: itemMatch[1].trim(),
        price: parseFloat(itemMatch[2]),
      });
    }
  });

  return {
    rawText: text,
    extracted: {
      vendor,
      date: date || new Date().toISOString().split("T")[0],
      items,
      total,
      tax,
    },
  };
};
