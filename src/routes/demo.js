import { Router } from "express";
import { demoHandler } from "../controllers/demoController.js";

const router = Router();

router.get("/", demoHandler);

export default router;
