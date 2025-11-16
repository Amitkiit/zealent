import express from 'express';
import helmet from 'helmet';
import compression from 'compression';
import cors from 'cors';
import mylistRoutes from './routes/mylist.routes';


const app = express();
app.use(helmet());
app.use(compression());
app.use(cors());
app.use(express.json());


app.use('/my-list', mylistRoutes);


app.get('/health', (_req, res) => res.json({ ok: true }));


export default app;