import express from 'express';
import bodyParser from 'body-parser';
import { connectDB } from './config/db.js';
import itemsRoutes from './routes/items.js';

const app = express();
const PORT = 3000;

app.use(bodyParser.json());

connectDB();

app.use('/items', itemsRoutes);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
