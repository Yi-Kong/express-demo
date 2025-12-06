import { Router } from "express";
import demoRoutes from "./demo.js";

const router = Router();

router.use("/demo", demoRoutes);

export default router;
