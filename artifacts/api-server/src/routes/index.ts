import { Router, type IRouter } from "express";
import healthRouter from "./health";
import profileRouter from "./profile";
import dashboardRouter from "./dashboard";
import planRouter from "./plan";
import tasksRouter from "./tasks";
import habitsRouter from "./habits";
import goalsRouter from "./goals";
import rewardsRouter from "./rewards";
import notificationsRouter from "./notifications";
import reportsRouter from "./reports";
import senseiRouter from "./sensei";
import hassanRouter from "./hassan";
import drneoRouter from "./drneo";

const router: IRouter = Router();

router.use(healthRouter);
router.use(profileRouter);
router.use(dashboardRouter);
router.use(planRouter);
router.use(tasksRouter);
router.use(habitsRouter);
router.use(goalsRouter);
router.use(rewardsRouter);
router.use(notificationsRouter);
router.use(reportsRouter);
router.use(senseiRouter);
router.use(hassanRouter);
router.use(drneoRouter);

export default router;
