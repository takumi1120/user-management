import * as bcrypt from "bcryptjs";
import * as jwt from "jsonwebtoken";
import { config } from "../../config";
import { createUser, } from "./users.repo";
import { Prisma } from "../generated/prisma";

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