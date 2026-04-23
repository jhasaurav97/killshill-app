import { Router } from "express";
import { createSignalController, getSignals, getSignalByIdController, deleteSignalController, getSignalStatusController } from "../controllers/signal.controller.js";

const router = Router();

router.get("/signals", getSignals);
router.post("/signals", createSignalController);
router.get("/signals/:id", getSignalByIdController);
router.delete("/signals/:id", deleteSignalController);
router.get("/signals/:id/status", getSignalStatusController);

export default router;