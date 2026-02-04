import express, { Request, Response, Router } from "express";
import { prisma } from "src/lib/prisma.js";
import { Post } from "src/model/post.js";

export function postRoutes() : Router {
    const router = express.Router();
    router.post("/posts", async (req: Request, res: Response) => {
        try {
            const { title, content, published, authorId } = req.body;
            const newPost = new Post(title, content, published, authorId, new Date(), new Date());
            const result = await prisma.post.create({
                data: newPost,
            });
            if (!result) {
                console.log("Post not created", result);
                return res.status(500).json({ error: "Post creation failed" });
            }
            return res.status(201).json({ message: "Post created successfully", postId: result.id });
        } catch (error) {
            res.status(500).json({ error: "Failed to create post" });
        }
    });
    return router;
}