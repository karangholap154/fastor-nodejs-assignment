import express from "express";
import { createEnquiry, claimEnquiry } from "../controllers/enquiryController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/submit", createEnquiry); // public
router.put("/claim/:id", authMiddleware, claimEnquiry); // private

export default router;
