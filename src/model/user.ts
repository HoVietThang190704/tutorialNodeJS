import type { User as IUser } from "@prisma/client";

export class User implements IUser {
    id: number;
    email: string;
    name: string | null;
    createdAt: Date;
    updatedAt: Date;

    constructor(id: number, email: string, name: string | null, createdAt: Date, updatedAt: Date) {
        this.id = id;
        this.email = email;
        this.name = name;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
    }
}