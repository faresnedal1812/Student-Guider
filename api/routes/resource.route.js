import express from "express";
import multer from "multer";
import path from "path";
import fs from "fs";
import { verifyToken } from "./../utils/verifyUser.js";
import { isContributor } from "./../utils/role.js";
import { uploadFile } from "../controllers/resource.controller.js";

const router = express.Router();

// Local disk storage (simple). Creates /uploads if missing.
const UPLOAD_DIR = path.join(process.cwd(), "uploads");
if (!fs.existsSync(UPLOAD_DIR)) fs.mkdirSync(UPLOAD_DIR, { recursive: true });

const upload = multer({
  storage: multer.memoryStorage(), // keep in memory to scan before writing disk
  limits: { fileSize: 50 * 1024 * 1024 }, // 50MB
});

router.post(
  "/upload-resource",
  verifyToken,
  isContributor,
  upload.single("file"),
  uploadFile
);

export default router;
