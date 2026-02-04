import express, { Request, Response, Router } from "express";
import { prisma } from "src/lib/prisma.js";
import { User } from "src/model/user.js";

export function userRoutes() : Router {
    const routes = express.Router();
    routes.post("/users", async (req: Request, res: Response) => {
        try {
            const { name, email } = req.body;
            const newUser = new User(1, email, name, new Date(), new Date());
            const result = await prisma.user.create({
                data: newUser,
            });
            res.status(201).json(result);   
        } catch (error) {
            res.status(500).json({ error: "Failed to create user" });
        }
    });
    return routes;  
}   