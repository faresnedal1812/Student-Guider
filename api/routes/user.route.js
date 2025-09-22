import express from "express";
import { YassenTest } from "../controllers/user.controller.js";

const router = express.Router();
router.get("/test", YassenTest);
export default router;