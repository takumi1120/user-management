import { Prisma } from "../generated/prisma";
import { prisma } from "../db";
import e from "express";

export async function createUser(input: {
    name: string;
    email: string;
    passwordHash: string;
}) {
    return prisma.user.create({
        data: input,
    });
}

export async function findAllUsers() {
    return prisma.user.findMany();
}

export async function findByIDusers(id: number) {
    return prisma.user.findUnique({
        where: { id },
    });
}

export async function deleteByuser(id: number) {
    return prisma.user.delete({
        where: { id },
    })
}

export async function uodateById(id: number, input: {
    name?: string;
    email?: string
}) {
    return prisma.user.update({
        where: { id },
        data: input
    })
}