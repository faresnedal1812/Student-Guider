import express from "express";
import { updateUser , deleteUser , yassenTest } from "../controllers/user.controller.js";
import { verifyToken } from "./../utils/verifyUser.js";

const router = express.Router();

router.get("/test", yassenTest);
router.put("/update-user/:userId", verifyToken, updateUser);
router.delete("/deleteUser/:userId", verifyToken, deleteUser);
export default router; 
