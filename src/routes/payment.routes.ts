import { Router, Request, Response } from "express";
import { prisma } from "src/lib/prisma.js";
import { Order } from "src/model/order.js";


export function paymentRoutes(): Router {
  const router = Router();

  router.post("/process-payment", async (req: Request, res: Response) => {
    try {
      const { userId, paymentMethod, quantity, productId } = req.body;
      console.log("Processing payment:", { userId, paymentMethod, quantity, productId });

      const userIdNum = Number(userId);
      const productIdNum = Number(productId);
      const quantityNum = Number(quantity);

      if (
        !userId ||
        !productId ||
        !quantity ||
        !paymentMethod ||
        isNaN(userIdNum) ||
        isNaN(productIdNum) ||
        isNaN(quantityNum) 
      ) {
        return res
          .status(400)
          .json({ message: "Missing or invalid payment information" });
      }

      const newOrder = new Order(
        userIdNum,
        productIdNum,
        quantityNum,
        new Date(),
        new Date()
      );

      const result = await prisma.$transaction(async (prisma) => {
        const product = await prisma.product.findUnique({
          where: { id: productIdNum },
        });
        if (!product) {
          throw new Error("Product not found");
        }
        if (product.amountInStock < quantityNum) {
          throw new Error("Insufficient stock");
        }
        const [order, updatedProduct] = await Promise.all([
          prisma.order.create({
            data: {
              userId: newOrder.userId,
              productId: newOrder.productId,
              quantity: newOrder.quantity,
              createdAt: newOrder.createdAt,
              updatedAt: newOrder.updatedAt,
            },
          }),
          prisma.product.update({
            where: { id: productIdNum },
            data: {
              amountInStock: {
                decrement: quantityNum,
              },
            },
          }),
        ]);

        return [order, updatedProduct];
      });

      return res
        .status(200)
        .json({ message: "Payment processed successfully", order: result });
    } catch (err: unknown) {
      res.status(500).json({ error: (err as Error).message });
    }
  });
  return router;
}


