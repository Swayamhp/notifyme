import { prisma } from './lib/prisma'
import express from 'express';
import authRoutes from './src/routes/auth.routes';
import cors from 'cors';
import cookieParser from "cookie-parser";
import userRoutes from './src/routes/user.routes';
import aiRoutes from './src/routes/ai.routes';
import trackJobRoutes from './src/routes/track_job.routes'
import { initBrowser,closeBrowser,extractHTML } from './src/utils/scrapeWebpage';
import { init } from 'groq-sdk/_shims';
const app = express();
app.use(cookieParser());
app.use(express.json());
app.use(cors({
  origin: ['http://localhost:3001', 'http://localhost:3000'], // your frontend url
  credentials: true,
   methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
}));

app.get('/test',async  (req, res) => {
  try {
    await initBrowser();
    const html = await extractHTML('https://www.amazon.in/iQOO-Dimensity-Processor-Military-Grade-Durability/dp/B0F2T674FJ/?_encoding=UTF8&pd_rd_w=PPAup&content-id=amzn1.sym.f386ea46-6bed-486b-a270-abe9eeba887c&pf_rd_p=f386ea46-6bed-486b-a270-abe9eeba887c&pf_rd_r=KBWAXZW5ZNHCT7C324BJ&pd_rd_wg=SiwgS&pd_rd_r=483d3fc4-ede6-4617-81f4-d0156a5ca331&ref_=pd_hp_d_atf_dealz_cs&th=1');
    console.log(html);
    res.json({ message: 'Scraping successful', html: html });
  } catch (error) {
    console.error('Error scraping webpage:', error);
    res.status(500).json({ message: 'Error scraping webpage' });
  }
  finally {
    closeBrowser();
  }
  
});


app.use('/api',authRoutes);
app.use('/api',userRoutes);
app.use('/api',aiRoutes);
app.use('/api',trackJobRoutes);
app.listen(3000, () => {
  console.log('Server is running on http://localhost:3000');
});


