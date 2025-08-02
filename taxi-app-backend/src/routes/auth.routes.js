import express from "express";
import { register, createProfile, logout } from "../controllers/auth.controller.js";

const router = express.Router();

router.post("/register", register);
router.post("/create-profile", createProfile);
router.post("/logout", logout);

export default router;
