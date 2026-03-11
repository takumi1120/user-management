export type Role = "user" | "admin";

export type StoredUser = {
    id: number;
    name: string;
    email: string;
    passwordHash: string;
    role: Role;
};

export const users: StoredUser[] = [];