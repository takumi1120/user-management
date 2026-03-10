import express from "express";
import type { Request, Response } from "express";
import cors from "cors";
import { logInfo, logError } from "./lib/logger";
import { config } from "./lib/config";
import "dotenv/config";
const app = express();
const port = config.port;




// JSONを受け取れるようにする（POST/PUTで必要）
app.use(express.json());

app.use(cors({ origin: config.corsOrigin }));

app.use((req, _res, next) => {
    logInfo("request", { method: req.method, path: req.path });
    next();
});

// ヘルスチェック（稼働確認）
app.get("/health", (_req: Request, res: Response) => {
    // res.status(200).json({ status: "ok" });
    throw new Error("boom")
});

// ダミーデータ
type User = { id: number; name: string };
const users: User[] = [
    { id: 1, name: "Taro" },
    { id: 2, name: "Hanako" },
];

// 一覧
app.get("/users", (_req: Request, res: Response) => {
    res.status(200).json({ items: users });
});

// 詳細
app.get("/users/:id", (_req: Request, res: Response) => {

    const id = Number(_req.params.id);
    console.log(id);
    const user = users.find((u) => u.id === id);
    console.log(user);
    if (!user) {
        return res.status(404).json({ message: "ユーザーはいません。" })
    }

    res.status(200).json({ item: user });
});
app.use((err: unknown, _req: Request, res: Response, _next: unknown) => {
    logError("unexpected error", { err: String(err) });
    res.status(500).json({
        error: { code: "INTERNAL_SERVER_ERROR", message: "unexpected error" },
    });
});
//ユーザー登録
// curl -Method POST http://localhost:3000/users -Headers @{ "Content-Type" = "application/json" } -Body '{"name":"Jiro"}'
app.post("/users", (req: Request, res: Response) => {
    const { name } = req.body;

    if (!name) {
        return res.status(400).json({ message: "name is required" });
    }

    const newUser: User = {
        id: users.length + 1,
        name,
    };

    users.push(newUser);

    res.status(201).json({ item: newUser });
});

app.use((err: unknown, _req: Request, res: Response, _next: unknown) => {
    console.error(err);
    res.status(500).json({
        error: { code: "INTERNAL_SERVER_ERROR", message: "unexpected error" },
    });
});

app.listen(config.port, () => {
    console.log(`Server running: http://localhost:${port}`);
});
