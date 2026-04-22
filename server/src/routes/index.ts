import { Hono } from "hono";
import adminRouter from "@/routes/admin";
import publicRouter from "@/routes/public";

const router = new Hono();

router.route("/admin", adminRouter);
router.route("/public", publicRouter);

export default router;
