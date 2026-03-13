import { Router } from "express";
import * as service from "./tasks.service";

export const tasksRouter = Router();



//一覧取得
tasksRouter.get("/", async (req, res, next) => {
    try {
        const tasks = await service.findAll();
        res.status(200).json(tasks)


    } catch (error) {
        next(error);
    }

})


tasksRouter.get("/:id", async (req, res, next) => {
    try {
        const tasks = await service.findById(Number(req.params.id));
        res.status(200).json(tasks);
    } catch (error) {
        next(error);
    }
})

tasksRouter.post("/register", async (req, res, next) => {
    try {
        const body = (req.body ?? {}) as {
            title?: string
            done?: boolean
            userId?: number
        };

        const { title, done, userId } = body;
        if (!title || typeof done === "undefined" || !userId) {
            res.status(400).json({ error: { code: "VALIDATION_ERROR", message: "だめ" } })
            return;
        }
        const result = await service.register({ title, done, userId })
        res.status(200).json(result)
    } catch (e) {
        next(e);
    }
})

tasksRouter.delete("/:id", async (req, res) => {
    await service.deletetask(Number(req.params.id));
    res.status(204).send();
})


tasksRouter.put("/:id", async (req, res, next) => {
    try {
        const id = Number(req.params.id)
        const body = (req.body ?? {}) as {
            title?: string;
            done: boolean;

        };
        const result = await service.updateUser(id, body)
        res.status(200).json(result)
    } catch (e) {
        next(e);
    }
})
