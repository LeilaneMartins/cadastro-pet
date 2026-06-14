import express from 'express';
import { configDotenv } from 'dotenv';
import routes from '../routes/routes.js';

configDotenv();
const app = express();

app.use(express.urlencoded({ extended: true })); //receber dados de formulario
app.use(express.json()); //receber dados no formato json

app.use(routes);

// 1. Rota Não Encontrada (404)
// Este middleware será executado se nenhuma rota anterior corresponder.
app.use((req, res, next) => {
  res.status(404).json({
    status: 'error',
    message: 'Rota não encontrada.',
  });
});

// 2. Tratamento de Erro Genérico (Error Handler)
// Este middleware "pega" qualquer erro que ocorrer nas rotas.
// Nota: Ele tem 4 argumentos (err, req, res, next).
app.use((err, req, res, next) => {
  console.error(err.stack); // Loga o erro no console para depuração
  res.status(500).json({
    status: 'error',
    message: 'Ocorreu um erro interno no servidor.',
  });
});

export default app;
