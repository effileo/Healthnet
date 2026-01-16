
import express from "express";
import { requireAuth } from "../../middleware/requireAuth.js";
import {
    getSystemStatsController,
    getRecentActivityController,
    getAllFacilitiesController,
    getAuditLogsController
} from "./admin.controller.js";

const route = express.Router();

route.get("/stats", requireAuth, getSystemStatsController);
route.get("/activity", requireAuth, getRecentActivityController);
route.get("/facilities", requireAuth, getAllFacilitiesController);
route.get("/audit-logs", requireAuth, getAuditLogsController);

export default route;
