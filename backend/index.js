import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import routes from './routes.js';

dotenv.config();
const app = express();
const port = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());
app.use('/api', routes);

app.get('/', (req, res) => {
  res.send({ message: 'AI Study Dashboard backend is running' });
});

app.listen(port, () => {
  console.log(`Backend running on http://localhost:${port}`);
});
