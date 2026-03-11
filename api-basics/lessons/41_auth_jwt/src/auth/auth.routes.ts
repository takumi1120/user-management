import { Router, Request, Response, NextFunction } from "express";
import * as service from "./auth.service";

export const authRouter = Router();

authRouter.post("/login", async (req, res, next) => {
    try {
        const body = (req.body ?? {}) as { email?: string; password?: string };
        const { email, password } = body;

        if (!email || !password) {
            res.status(400).json({ error: { code: "VALIDATION_ERROR", message: "email and password are required" } });
            return;
        }

        const result = await service.login(email, password);
        res.status(200).json(result);
    } catch (e) {
        next(e);
    }
});
authRouter.post("/register", async (req, res, next) => {
    console.log("test");
    try {
        const body = (req.body ?? {}) as { name?: string; email?: string; password?: string; role?: string };
        const { name, email, password, role } = body;
        if (!name || !email || !password || !role) {
            res.status(400).json({ error: { code: "VALIDATION_ERROR", message: "no!!" } });
            return;
        }
        const result = await service.register({ name, email, password, role });
        res.status(200).json(result);
    } catch (e) {
        next(e);
    }
})
