import { prisma } from './lib/prisma'
import express from 'express';
import authRoutes from './src/routes/auth.routes';
import cors from 'cors';
import cookieParser from "cookie-parser";
import userRoutes from './src/routes/user.routes';
import aiRoutes from './src/routes/ai.routes';

const app = express();
app.use(cookieParser());
app.use(express.json());
app.use(cors({
  origin: ['http://localhost:3001', 'http://localhost:3000'], // your frontend url
  credentials: true,
}));

app.get('/test', (req, res) => {
  res.send('Hello World!');
});
app.use('/api',authRoutes);
app.use('/api',userRoutes);
app.use('/api',aiRoutes);
app.listen(3000, () => {
  console.log('Server is running on http://localhost:3000');
});
// async function main() {
//   // Create a new user with a post
//   const user = await prisma.user.create({
//     data: {
//       name: 'Alice',
//       email: 'alice@prisma.io',
//       posts: {
//         create: {
//           title: 'Hello World',
//           content: 'This is my first post!',
//           published: true,
//         },
//       },
//     },
//     include: {
//       posts: true,
//     },
//   })
//   console.log('Created user:', user)

//   // Fetch all users with their posts
//   const allUsers = await prisma.user.findMany({
//     include: {
//       posts: true,
//     },
//   })
//   console.log('All users:', JSON.stringify(allUsers, null, 2))
// }

