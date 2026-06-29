import express from "express";
import {
  createLead,
  deleteLead,
  getLeads,
  updateLeadStatus,
} from "../controllers/leadController.js";
import { protectAdmin } from "../middleware/adminAuth.js";

const router = express.Router();

router.route("/").post(createLead).get(protectAdmin, getLeads);

router
  .route("/:id")
  .put(protectAdmin, updateLeadStatus)
  .delete(protectAdmin, deleteLead);

export default router;
