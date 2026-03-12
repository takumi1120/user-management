import { Prisma } from "../generated/prisma";
import { prisma } from "../db";

export async function createUser(input: {
    name: string;
    email: string;
    passwordHash: string;
}) {
    return prisma.user.create({
        data: input,
    });
}