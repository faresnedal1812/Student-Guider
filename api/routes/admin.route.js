import express from "express";
import { verifyToken } from "./../utils/verifyUser.js";
import { isAdmin } from "../utils/role.js";
import { listUsers, setRole } from "../controllers/admin.controller.js";

const router = express.Router();

router.get("/list-users", verifyToken, isAdmin, listUsers);
router.patch("/update-role/:userId/role", verifyToken, isAdmin, setRole);

export default router;
