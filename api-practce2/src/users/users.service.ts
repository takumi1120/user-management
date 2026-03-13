import * as bcrypt from "bcryptjs";
import * as jwt from "jsonwebtoken";
import { config } from "../config";
import { createUser, findAllUsers, findByIDusers, deleteByuser, uodateById } from "./users.repo";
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


export async function register(input: {
    name: string;
    email: string;
    password: string
}) {
    const passwordHash = await bcrypt.hash(input.password, 10);

    try {
        const user = await createUser({
            name: input.name,
            email: input.email,
            passwordHash,

        });
        return user;
    } catch (e) {
        if (e instanceof Prisma.PrismaClientKnownRequestError &&
            e.code === "P2002"
        ) {
            throw new HttpError(
                400,
                "VALIDATION_ERROR",
                "email already exists"
            );
        }

        throw e;
    }
}
export async function findAll() {
    return findAllUsers();
}

export async function findById(id: number) {
    return findByIDusers(id)
}
export async function deleteUser(id: number) {
    return deleteByuser(id)
}


// 

export async function updateUser(id: number, input: { name?: string; email?: string }) {
    const user = await findById(id);
    if (!user) throw new HttpError(404, "NOT_FOUND", "User not found");
    return await uodateById(id, input);
}
