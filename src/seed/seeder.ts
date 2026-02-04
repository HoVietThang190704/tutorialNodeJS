import { prisma } from "../lib/prisma.js";
import { Product } from "../model/product.js";

const MAX_PRODUCTS = 100;

class Seeder {
  async seedProducts() {
    const products: Product[] = new Array<Product>();
    for (let i = 1; i <= MAX_PRODUCTS; i++) {
      const product = new Product(
        i,
        `Product ${i}`,
        `Description for Product ${i}`,
        parseFloat((Math.random() * 100).toFixed(2)),
        Math.floor(Math.random() * 50) + 1,
        new Date(),
        new Date()
      );
      products.push(product);
    }

    await prisma.product.createMany({
      data: products.map((p) => ({
        name: p.name,
        price: p.price,
        amountInStock: p.amountInStock,
        description: p.description,
        createdAt: p.createdAt,
        updatedAt: p.updatedAt,
      })),
      skipDuplicates: true,
    });

    return this;
  }
}

const seeder = new Seeder();
seeder.seedProducts();