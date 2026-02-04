import express, { Request, Response } from 'express';
import { User } from './model/user.js';
import { prisma } from './lib/prisma.js';
import { productRoutes } from './routes/product.routes.js';
import { postRoutes } from './routes/post.routes.js';
import { userRoutes } from './routes/user.routes.js';
import { paymentRoutes } from './routes/payment.routes.js';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use("", productRoutes());
app.use("", postRoutes());
app.use("", userRoutes());
app.use("", paymentRoutes());

app.post('/users', async(req: Request, res: Response) => {
    const { name, email } = req.body;

    const newUser = new User(1, email, name, new Date(), new Date());

    await prisma.user.create({
        data: {
            email: newUser.email,
            name: newUser.name,
            createdAt: newUser.createdAt,
            updatedAt: newUser.updatedAt,
        },
    });
    return res.status(201).json({message: 'User created successfully' });
});

app.get('/users', async (req: Request, res: Response) => {
    try {
        const users = await prisma.user.findMany();
        return res.status(200).json(users);
    } catch (error) {
        return res.status(500).json({ error: 'Failed to fetch users' });
    }
});

app.get('/users/find', async (req: Request, res: Response) => {
    try {
        const { name } = req.query;
        const users = await prisma.user.findMany({
            where: {
                name: { contains: String(name)}
            }
        });
        return res.status(200).json(users);
    } catch (error) {
        return res.status(500).json({ error: 'Failed to fetch users' });
    }
});

app.delete('/users/:id', async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        await prisma.user.delete({
            where: { id: Number(id) }
        })
        return res.status(200).json({ message: 'User deleted successfully' });
    } catch (error) {
        return res.status(500).json({ error: 'Failed to delete user' });
    }
});

app.post("/payment", async (req: Request, res: Response) => {
    try {
        const { amount, userId } = req.body;    
    } catch (error) {
        return res.status(500).json({ error: 'Payment processing failed' });
    }
})



app.get('/', (req: Request, res: Response) => {
    res.send('Hello, World!');
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
