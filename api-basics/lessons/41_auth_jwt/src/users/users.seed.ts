import bcrypt from "bcryptjs";
import { prisma } from "../db";

/**
 * Seed the database with two users used by the integration tests.  This
 * replaces the old in-memory implementation which wasn't compatible with
 * the Prisma-based repository (the tests were inserting into an array but
 * the login code looked up users via Prisma, so the lookup always failed).
 */
export async function seedUsers() {
    // if any users already exist we assume the database has been seeded
    const existing = await prisma.user.count();
    if (existing > 0) {
        return;
    }

    const passwordHash = await bcrypt.hash("passw0rd", 10);

    await prisma.user.createMany({
        data: [
            {
                name: "Alice",
                email: "alice@example.com",
                passwordHash,
                role: "user",
            },
            {
                name: "Admin",
                email: "admin@example.com",
                passwordHash,
                role: "admin",
            },
        ],
        skipDuplicates: true,
    });
}