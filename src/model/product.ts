import type { Product as IProduct } from '@prisma/client';

export class Product implements IProduct {
    id: number;
    name: string;
    description: string | null;
    amountInStock: number;
    price: number;
    createdAt: Date;
    updatedAt: Date;
    constructor(id: number, name: string, description: string | null, amountInStock: number, price: number, createdAt: Date, updatedAt: Date) {
        this.id = id;
        this.name = name;
        this.description = description;
        this.amountInStock = amountInStock;
        this.price = price;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
    }
}