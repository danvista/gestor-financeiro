require('dotenv').config();

const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const conectarBanco = require('./config/db');
const movimentacoesRoutes = require('./routes/movimentacoes');

const PORT = process.env.PORT || 3000;
const MONGODB_URI = process.env.MONGODB_URI;

const app = express();

app.use(cors());
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', banco: mongoose.connection.readyState === 1 ? 'conectado' : 'desconectado' });
});

app.use('/api/movimentacoes', movimentacoesRoutes);

app.use((req, res) => {
  res.status(404).json({ erro: 'Rota não encontrada' });
});

// Tratamento centralizado de erros
app.use((err, req, res, next) => {
  if (err instanceof mongoose.Error.ValidationError) {
    const detalhes = Object.values(err.errors).map((e) => e.message);
    return res.status(400).json({ erro: 'Dados inválidos', detalhes });
  }
  if (err instanceof mongoose.Error.CastError) {
    return res.status(400).json({ erro: `Valor inválido para o campo "${err.path}"` });
  }
  console.error(err);
  res.status(500).json({ erro: 'Erro interno do servidor' });
});

conectarBanco(MONGODB_URI)
  .then(() => {
    app.listen(PORT, () => console.log(`API rodando em http://localhost:${PORT}`));
  })
  .catch((err) => {
    console.error('Falha ao conectar no MongoDB:', err.message);
    process.exit(1);
  });
