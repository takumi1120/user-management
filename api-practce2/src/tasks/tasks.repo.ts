import { Prisma } from "../generated/prisma";
import { prisma } from "../db";
import e from "express";
import { tasksRouter } from "./tasks.routers";



export async function findAllTasks() {
    return prisma.task.findMany(
        { include: { user: true } }
    );
}




export async function findByIDtask(id: number) {
    return prisma.task.findUnique({
        where: { id },
    });
}

export async function createtask(input: {
    title: string,
    done: boolean,
    userId: number
}) {
    return prisma.task.create({
        data: input,
    });
}


export async function deleteBytask(id: number) {
    return prisma.task.delete({
        where: { id },
    })
}

export async function updateBytask(id: number, input: {
    title?: string
    done?: boolean
}) {
    return prisma.task.update({
        where: { id },
        data: input
    })
}

