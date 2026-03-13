import express from "express";
import { usersRouter } from "./users/users.routes";
import { tasksRouter } from "./tasks/tasks.routers";

import helmet from "helmet";
import rateLimit from "express-rate-limit";
export function buildApp() {
    const app = express();
    app.use(helmet());



    const limiter = rateLimit({
        windowMs: 60 * 1000,
        limit: 60,
    });
    app.use(limiter);
    app.use("/users", usersRouter);
    app.use("/tasks", tasksRouter);
    app.use(express.json());
    return app;
};
