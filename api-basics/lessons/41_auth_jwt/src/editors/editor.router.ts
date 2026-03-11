import { Router } from "express";
import { requireAuth, requireRole, AuthedRequest } from "../auth/auth.middleware";

export const editorsRouter = Router();




editorsRouter.get("/", (_req, res) => {
    res.status(200).json({ secret: "editor-only" });
});