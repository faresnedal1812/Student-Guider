import crypto from "crypto";

export const sha256FileBuffer = (buffer) =>
  crypto.createHash("sha256").update(buffer).digest("hex");

export const normalizeTitle = (t) =>
  (t || "").toLowerCase().replace(/\s+/g, " ").trim();
