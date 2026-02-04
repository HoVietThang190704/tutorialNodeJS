import express, { Request, Response, Router } from "express";
import { prisma } from "src/lib/prisma.js";
import { Product } from "src/model/product.js";

export function productRoutes() : Router{
    const router = express.Router();
    router.post("/products", async (req: Request, res: Response) => {
        try {
            const { name, description, amountInStock, price } = req.body;
            const newProduct = new Product(1, name, description, price, amountInStock, new Date(), new Date());
            const result = await prisma.product.create({
                data: newProduct,
            });
            if (!result) {
                console.log("Product not created", result);
                return res.status(500).json({ error: "Product creation failed" });
            }
            return res.status(201).json({ message: "Product created successfully", productId: result.id });
        } catch (error) {
            res.status(500).json({ error: "Failed to create product" });
        }
    });
    
    router.get("/products", async (req: Request, res: Response) => {
        try {
            const { limit } = req.query;
            const products: Array<Product> = await prisma.product.findMany({
                take: limit ? Number(limit) : 10,
                where: {
                    price: { lt: 40 },
                    name: {not: ""}
                }
            });
            if (!products) {
                return res.status(404).json({ message: "No products found" });
            }
            return res.status(200).json(products);
        } catch (error) {
            return res.status(500).json({ error: "Failed to fetch products" });
        }
    })
    return router;
}
