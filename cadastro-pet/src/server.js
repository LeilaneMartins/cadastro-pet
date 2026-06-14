import app from './config/app.js';
import dotenv from 'dotenv';

dotenv.config();

console.log('[SERVER]', process.env.mongoURI);

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta http://localhost:${PORT}`);
});
