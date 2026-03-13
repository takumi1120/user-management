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
//一覧取得
usersRouter.get("/", async (req, res, next) => {
    try {
        const users = await service.findAll();
        res.status(200).json(users)


    } catch (error) {
        next(error);
    }

})

usersRouter.get("/:id", async (req, res, next) => {
    try {
        const user = await service.findById(Number(req.params.id));
        res.status(200).json(user);
    } catch (error) {
        next(error);
    }
})
usersRouter.delete("/:id", async (req, res) => {
    await service.deleteUser(Number(req.params.id));
    res.status(204).send();
})



usersRouter.put("/:id", async (req, res, next) => {
    try {
        const id = Number(req.params.id)
        const body = (req.body ?? {}) as {
            name?: string;
            email?: string;

        };
        const result = await service.updateUser(id, body)
        res.status(200).json(result)
    } catch (e) {
        next(e);
    }
})