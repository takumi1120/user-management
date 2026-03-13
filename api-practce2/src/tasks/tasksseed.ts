import bcrypt from "bcryptjs";
import { prisma } from "../db";

/**
 * Seed the database with two users used by the integration tests.  This
 * replaces the old in-memory implementation which wasn't compatible with
 * the Prisma-based repository (the tests were inserting into an array but
 * the login code looked up users via Prisma, so the lookup always failed).
 */
export async function seedtasks() {
    // if any users already exist we assume the database has been seeded
    const existing = await prisma.task.count();
    if (existing > 0) {
        return;
    }



    await prisma.task.createMany({
        data: [
            {
                title: "買いもの",
                done: false,
                userId: 1
            },
            {
                title: "トイレ",
                done: true,
                userId: 1
            },
        ],
        skipDuplicates: true,
    });
}