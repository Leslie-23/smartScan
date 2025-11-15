import React from "react";
import { Download, Share2, Copy } from "lucide-react";

const SummaryCard = ({ data, onExport }) => {
  if (!data) return null;

  const exportAsJSON = () => {
    const dataStr = JSON.stringify(data, null, 2);
    const dataBlob = new Blob([dataStr], { type: "application/json" });

    const link = document.createElement("a");
    link.href = URL.createObjectURL(dataBlob);
    link.download = `receipt-${Date.now()}.json`;
    link.click();
  };

  const exportAsCSV = () => {
    const items = data.items || [];
    const csvContent = [
      ["Vendor", "Date", "Item Name", "Price", "Total"],
      ...items.map((item) => [
        data.vendor,
        data.date,
        item.name,
        item.price,
        data.total,
      ]),
      ["", "", "", "Total", data.total],
    ]
      .map((row) => row.join(","))
      .join("\n");

    const blob = new Blob([csvContent], { type: "text/csv" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `receipt-${Date.now()}.csv`;
    link.click();
  };

  const copyToClipboard = async () => {
    const text = `Receipt from ${data.vendor} on ${data.date}: Total $${data.total}`;
    await navigator.clipboard.writeText(text);
    alert("Summary copied to clipboard!");
  };

  return (
    <div className="card max-w-2xl mx-auto">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-xl font-bold text-gray-900">Export Options</h3>
        <div className="flex gap-2">
          <button
            onClick={copyToClipboard}
            className="flex items-center gap-2 btn-secondary text-sm"
          >
            <Copy className="h-4 w-4" />
            Copy
          </button>
          <button
            onClick={exportAsJSON}
            className="flex items-center gap-2 btn-primary text-sm"
          >
            <Download className="h-4 w-4" />
            JSON
          </button>
          <button
            onClick={exportAsCSV}
            className="flex items-center gap-2 btn-primary text-sm"
          >
            <Download className="h-4 w-4" />
            CSV
          </button>
        </div>
      </div>

      <div className="bg-gray-50 rounded-lg p-4">
        <pre className="text-sm text-gray-700 whitespace-pre-wrap">
          {JSON.stringify(data, null, 2)}
        </pre>
      </div>
    </div>
  );
};

export default SummaryCard;
