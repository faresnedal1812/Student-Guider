import express from "express";
import { updateUser, YassenTest } from "../controllers/user.controller.js";
import { verifyToken } from "./../utils/verifyUser.js";

const router = express.Router();

router.get("/test", YassenTest);
router.put("/update-user/:userId", verifyToken, updateUser);
export default router;
