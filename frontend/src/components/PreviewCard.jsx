import React from "react";
import { Calendar, Store, DollarSign, FileText } from "lucide-react";

const PreviewCard = ({ data }) => {
  if (!data) return null;

  const { vendor, date, items, total, tax, subtotal, summary } = data;

  return (
    <div className="card max-w-4xl mx-auto">
      <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
        <FileText className="h-6 w-6 text-blue-600" />
        Receipt Analysis
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Basic Info */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-gray-900">
            Basic Information
          </h3>

          <div className="flex items-center gap-3">
            <Store className="h-5 w-5 text-gray-400" />
            <div>
              <p className="text-sm text-gray-500">Vendor</p>
              <p className="font-medium">{vendor || "Not specified"}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Calendar className="h-5 w-5 text-gray-400" />
            <div>
              <p className="text-sm text-gray-500">Date</p>
              <p className="font-medium">{date || "Not specified"}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <DollarSign className="h-5 w-5 text-gray-400" />
            <div>
              <p className="text-sm text-gray-500">Total Amount</p>
              <p className="font-medium text-lg text-green-600">
                {total ? `$${total.toFixed(2)}` : "Not specified"}
              </p>
            </div>
          </div>
        </div>

        {/* Financial Breakdown */}
        <div className="space-y-3">
          <h3 className="text-lg font-semibold text-gray-900">
            Financial Breakdown
          </h3>

          {subtotal && (
            <div className="flex justify-between">
              <span className="text-gray-600">Subtotal:</span>
              <span className="font-medium">${subtotal.toFixed(2)}</span>
            </div>
          )}

          {tax && (
            <div className="flex justify-between">
              <span className="text-gray-600">Tax:</span>
              <span className="font-medium">${tax.toFixed(2)}</span>
            </div>
          )}

          {total && (
            <div className="flex justify-between border-t pt-2">
              <span className="text-gray-900 font-semibold">Total:</span>
              <span className="text-green-600 font-bold">
                ${total.toFixed(2)}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Items List */}
      {items && items.length > 0 && (
        <div className="mt-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-3">Items</h3>
          <div className="space-y-2 max-h-48 overflow-y-auto">
            {items.map((item, index) => (
              <div
                key={index}
                className="flex justify-between py-2 border-b border-gray-100"
              >
                <span className="text-gray-700">{item.name}</span>
                <span className="font-medium">${item.price?.toFixed(2)}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* AI Summary */}
      {summary && (
        <div className="mt-6 p-4 bg-blue-50 rounded-lg">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            AI Summary
          </h3>
          <p className="text-gray-700">{summary}</p>
        </div>
      )}
    </div>
  );
};

export default PreviewCard;
