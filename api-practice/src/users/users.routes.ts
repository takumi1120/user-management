import { Router } from "express";
import * as service from "./users.service";

export const usersRouter = Router();


usersRouter.post("/register", async (req, res, next) => {
    try {
        const body = (req.body ?? {}) as {
            name?: string;
            email?: string;
            password?: string;
        };
        const { name, email, password } = body;
        if (!name || !email || !password) {
            res.status(400).json({ error: { code: "VALIDATION_ERROR", message: "だめ" } })
            return;
        }
        const result = await service.register({ name, email, password })
        res.status(200).json(result)
    } catch (e) {
        next(e);
    }
})