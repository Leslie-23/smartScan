import React, { useState } from "react";
import UploadBox from "../components/UploadBox.jsx";
import PreviewCard from "../components/PreviewCard.jsx";
import SummaryCard from "../components/SummaryCard.jsx";
import { useUpload } from "../hooks/useUpload.js";
import { Scan, Zap, Shield } from "lucide-react";

const Home = () => {
  const [selectedFile, setSelectedFile] = useState(null);
  const { uploadFile, loading, error, data, reset } = useUpload();

  const handleFileSelect = (file) => {
    setSelectedFile(file);
    if (file) {
      uploadFile(file);
    } else {
      reset();
    }
  };

  const handleNewScan = () => {
    setSelectedFile(null);
    reset();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center gap-3">
              <div className="bg-blue-600 p-2 rounded-lg">
                <Scan className="h-6 w-6 text-white" />
              </div>
              <h1 className="text-2xl font-bold text-gray-900">SmartScan</h1>
            </div>
            <span className="text-sm text-gray-500">
              AI-Powered Receipt Scanner
            </span>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section */}
        {!data && !loading && (
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Scan Receipts with AI
            </h2>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Upload a receipt image and let our AI extract vendor, items,
              totals, and generate insights automatically.
            </p>

            {/* Features */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
              <div className="text-center p-6">
                <Zap className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">AI Powered</h3>
                <p className="text-gray-600">
                  Advanced OCR and LLM technology for accurate extraction
                </p>
              </div>
              <div className="text-center p-6">
                <Scan className="h-12 w-12 text-green-600 mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">Multi-Format</h3>
                <p className="text-gray-600">
                  Supports JPG, PNG, GIF, WEBP images
                </p>
              </div>
              <div className="text-center p-6">
                <Shield className="h-12 w-12 text-purple-600 mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">Secure</h3>
                <p className="text-gray-600">
                  Your data is processed securely and never stored
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Upload Section */}
        <div className="mb-8">
          <UploadBox onFileSelect={handleFileSelect} loading={loading} />
        </div>

        {/* Error Display */}
        {error && (
          <div className="max-w-2xl mx-auto mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-red-800 font-medium">Error: {error}</p>
            <button
              onClick={handleNewScan}
              className="mt-2 text-sm text-red-600 hover:text-red-800 underline"
            >
              Try again
            </button>
          </div>
        )}

        {/* Results */}
        {data && (
          <div className="space-y-6">
            <PreviewCard data={data} />
            <SummaryCard data={data} />

            <div className="text-center">
              <button onClick={handleNewScan} className="btn-primary">
                Scan Another Receipt
              </button>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <p className="text-center text-gray-500">
            Built with React, Node.js, and HuggingFace AI
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Home;
