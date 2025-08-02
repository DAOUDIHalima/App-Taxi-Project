import express from 'express';
import "dotenv/config";
import cors from "cors";
import morgan from "morgan";

import authRoutes from './routes/auth.routes.js';
import { connectDB } from './config/db.js';


const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(cors());
app.use(morgan("dev"));

app.use ("/api/auth", authRoutes);

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server is running on http://0.0.0.0:${PORT}`);
  connectDB();
});
