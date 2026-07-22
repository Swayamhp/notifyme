import { prisma } from './lib/prisma'
import express from 'express';
import http from 'http';
import authRoutes from './src/routes/auth.routes';
import cors from 'cors';
import cookieParser from "cookie-parser";
import userRoutes from './src/routes/user.routes';
import aiRoutes from './src/routes/ai.routes';
import trackJobRoutes from './src/routes/track_job.routes'
import { WebSocketServer } from 'ws';
import { init } from 'groq-sdk/_shims';
import setupAgentSocket from './src/websocket/agent.socket';
import "dotenv/config";

const app = express();
app.use(cookieParser());
app.use(express.json());
app.use(cors({
  origin: ['http://localhost:3001', 'http://localhost:3000'], // your frontend url
  credentials: true,
   methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
}));

//Creating server 
const server = http.createServer(app);

app.get('/test',async  (req, res) => {
res.json({message:"This is testing"})
  
});
const wss = new WebSocketServer({ server });

setupAgentSocket(wss);

app.use('/api',authRoutes);
app.use('/api',userRoutes);
app.use('/api',aiRoutes);
app.use('/api',trackJobRoutes);
server.listen(3000, () => {
  console.log('Server is running on http://localhost:3000');
});


