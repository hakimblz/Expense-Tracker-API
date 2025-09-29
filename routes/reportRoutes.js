import { Router } from "express";
import { getDetailedMonthlyReport } from "../controllers/reportController.js";
import { authMiddleware } from "../middleware/authmiddleware.js";

const router = Router();

router.use(authMiddleware);

// Rapport détaillé mensuel
router.get("/monthly/detailed/:id", getDetailedMonthlyReport);

export default router;
