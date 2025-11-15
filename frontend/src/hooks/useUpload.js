import { useState } from "react";
import { uploadReceipt } from "../api/upload.js";

export const useUpload = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [data, setData] = useState(null);

  const uploadFile = async (file) => {
    setLoading(true);
    setError(null);

    try {
      const result = await uploadReceipt(file);
      if (result.success) {
        setData(result.data);
      } else {
        setError(result.error);
      }
    } catch (err) {
      setError(err.response?.data?.error || "Upload failed");
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setLoading(false);
    setError(null);
    setData(null);
  };

  return {
    uploadFile,
    loading,
    error,
    data,
    reset,
  };
};
