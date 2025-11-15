export const validateFile = (file) => {
  if (!file) {
    throw new Error("No file uploaded");
  }
  return true;
};

export const validateText = (text) => {
  if (!text || text.trim().length === 0) {
    throw new Error("No text provided for summarization");
  }
  if (text.length > 10000) {
    throw new Error("Text too long. Maximum 10000 characters allowed.");
  }
  return true;
};
