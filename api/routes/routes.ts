import { Router } from "express";

import meetingRoutes from "./meetingRoutes";

const router = Router();

/**
 * Register domain-specific route modules.
 *
 * All routes below are mounted from `src/index.ts` under `/api/v1`.
 */

router.use("/meetings", meetingRoutes);

export default router;
