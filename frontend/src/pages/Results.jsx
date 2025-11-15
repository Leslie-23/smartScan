import React from "react";
import { Link } from "react-router-dom";
import PreviewCard from "../components/PreviewCard.jsx";
import SummaryCard from "../components/SummaryCard.jsx";
import { ArrowLeft } from "lucide-react";

const Results = ({ data, onReset }) => {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Link
          to="/"
          onClick={onReset}
          className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 mb-6"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Scanner
        </Link>

        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Receipt Analysis Complete
          </h1>
          <p className="text-gray-600">
            Here's what our AI extracted from your receipt
          </p>
        </div>

        <div className="space-y-6">
          <PreviewCard data={data} />
          <SummaryCard data={data} />
        </div>
      </div>
    </div>
  );
};

export default Results;
