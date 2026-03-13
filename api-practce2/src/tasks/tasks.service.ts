import * as bcrypt from "bcryptjs";
import * as jwt from "jsonwebtoken";
import { config } from "../config";
import { createtask, findAllTasks, findByIDtask, deleteBytask, updateBytask } from "./tasks.repo";

import { Prisma } from "../generated/prisma";
import { prisma } from "../db";
import e from "express";



export class HttpError extends Error {
    status: number;
    code: string;
    constructor(status: number, code: string, message: string) {
        super(message);
        this.status = status;
        this.code = code;
    }
}


export async function findAll() {
    return findAllTasks();
}

export async function findById(id: number) {
    return findByIDtask(id)
}


export async function register(input: {
    title: string
    done: boolean
    userId: number
}) {


    try {
        const tasks = await createtask({
            title: input.title,
            done: input.done,
            userId: input.userId

        });
        return tasks;
    } catch (e) {


        throw e;
    }
}

export async function deletetask(id: number) {
    return deleteBytask(id)
}

export async function updateUser(id: number, input: { title?: string; done?: boolean }) {
    console.log(id);
    const task = await findById(id);
    console.log(task);
    if (!task) throw new HttpError(404, "NOT_FOUND", "User not found");
    return await updateBytask(id, input);
}