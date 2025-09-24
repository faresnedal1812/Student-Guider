import path from "path";
import fs from "fs";
import Resource from "../models/resource.model.js";
import { scanBuffer } from "./../utils/virusScan.js";
import { sha256FileBuffer, normalizeTitle } from "./../utils/originality.js";

export const uploadFile = async (req, res, next) => {
  try {
    const {
      title,
      major,
      course,
      semester,
      resourceType,
      description,
      linkUrl,
    } = req.body;
    if (!title || !major || !course || !semester || !resourceType) {
      return res.status(400).json({ error: "Missing required metadata" });
    }

    let filePath, fileSize, fileMIME, fileHash;

    if (!req.file && !linkUrl) {
      return res.status(400).json({ error: "Provide a file or a linkUrl" });
    }

    // If file, virus scan + hash + save to disk
    if (req.file) {
      const { buffer, mimetype, originalname, size } = req.file;

      const scan = await scanBuffer(buffer);
      if (!scan.clean)
        return res
          .status(400)
          .json({ error: "File blocked by AV", reason: scan.reason });

      const hash = sha256FileBuffer(buffer);
      const safeName =
        Date.now() + "_" + originalname.replace(/[^\w.\-]/g, "_");
      const dest = path.join(UPLOAD_DIR, safeName);
      fs.writeFileSync(dest, buffer);

      filePath = dest;
      fileSize = size;
      fileMIME = mimetype;
      fileHash = hash;

      // Originality check: duplicate by hash?
      const dupByHash = await Resource.findOne({
        fileHash,
        fileHash: { $ne: null },
      });
      if (dupByHash) {
        // still save, but leave as pending for manual review
      }
    }

    // Title similarity (very simple: exact normalized match + same course/semester/type)
    const titleNorm = normalizeTitle(title);
    const maybeDupTitle = await Resource.findOne({
      titleNorm,
      course,
      semester,
      resourceType,
    });

    const doc = await Resource.create({
      title,
      major,
      course,
      semester,
      resourceType,
      description,
      filePath,
      fileSize,
      fileMIME,
      fileHash,
      linkUrl: linkUrl || undefined,
      uploader: req.user.id,
      status: "pending",
      titleNorm,
    });

    const originalityHint =
      !!(fileHash || titleNorm) &&
      (maybeDupTitle ? "possible-duplicate" : "none");

    res.json({
      ok: true,
      resourceId: doc._id,
      moderation: "queued",
      originality: originalityHint,
    });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "Upload failed" });
  }
};
