import express from "express";
import { uploadReceipt } from "../controllers/upload.controller.js";
import { upload } from "../utils/fileStorage.js";

const router = express.Router();

router.post("/upload", upload.single("receipt"), uploadReceipt);

export default router;
