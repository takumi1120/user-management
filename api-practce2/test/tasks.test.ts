import request from "supertest";
import { buildApp } from "../src/app";
import { seedtasks } from "../src/tasks/tasksseed";
import { prisma } from "../src/db";
import * as bcrypt from "bcryptjs";

const app = buildApp();


// async function findAllTasks() {
//     return prisma.task.findMany(
//         { include: { user: true } }
//     );

describe("task CRUD", () => {
    let userId: number;
    let tasked: number;

    //テストユーザーのインサート、削除
    beforeAll(async () => {
        ()
    })
    afterAll(async () => {

    })

    test("GETタスクをっ返す", async () => {
        //request(app)
        const res = await request(app).get("/tasks");
        //タスク一覧APIのレスポンスのstatusコードが２００
        expect(res.status).toBe(200);
        //レスポンスのボディが配列になってるか
        expect(Array.isArray(res.body)).toBe(true);
        //レスポンスのボディにtitleというプロパティがあるか
        expect(res.body).toHaveProperty("title")
    })
})