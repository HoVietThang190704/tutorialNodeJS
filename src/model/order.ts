import { Order as IOrder } from "@prisma/client";
export class Order implements Omit<IOrder, "id"> {
    productId: number;
    userId: number;
    quantity: number;
    createdAt: Date;
    updatedAt: Date;
    constructor(productId: number, userId: number, quantity: number, createdAt: Date, updatedAt: Date) {
        this.productId = productId;
        this.userId = userId;
        this.quantity = quantity;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
    }
}