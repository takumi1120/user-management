// import { Router } from "express";
// import { requireAuth, requireRole, AuthedRequest } from "../auth/auth.middleware";

// export const usersRouter = Router();

// usersRouter.get("/me", requireAuth, (req: AuthedRequest, res) => {
//     res.status(200).json({ me: req.user });
// });

// usersRouter.get("/admin/secret", requireAuth, requireRole("admin"), (_req, res) => {
//     res.status(200).json({ secret: "admin-only" });
// });
import { Router } from "express";
import { requireAuth, requireRole, AuthedRequest, } from "../auth/auth.middleware";
import { findById, findall, deleteUser } from "./users.repo";

export const usersRouter = Router();

usersRouter.get("/", requireAuth, async (req: AuthedRequest, res) => {
    const users = await findall();
    res.status(200).json({ users });
});
usersRouter.get("/me", requireAuth, async (req: AuthedRequest, res) => {
    res.status(200).json({ me: req.user });
});


usersRouter.get("/admin/secret", requireAuth, requireRole("admin"), (_req, res) => {
    res.status(200).json({ secret: "admin-only" });
});
usersRouter.get("/:id", requireAuth, async (req: AuthedRequest, res) => {
    const users = await findById(Number(req.params.id));
    res.status(200).json({ users });
});
usersRouter.delete("/:id", requireAuth, requireRole("admin"), async (req: AuthedRequest, res) => {
    await deleteUser(Number(req.params.id));
    res.status(204).send();
});