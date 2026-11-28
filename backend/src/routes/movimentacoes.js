const express = require('express');
const mongoose = require('mongoose');
const Movimentacao = require('../models/Movimentacao');
const { CATEGORIAS } = require('../models/Movimentacao');

const router = express.Router();

// Monta o filtro do MongoDB a partir da query string:
// ?tipo=receita|despesa&categoria=Lazer&inicio=2026-01-01&fim=2026-01-31
function montarFiltro(query) {
  const filtro = {};
  if (query.tipo) filtro.tipo = query.tipo;
  if (query.categoria) filtro.categoria = query.categoria;
  if (query.inicio || query.fim) {
    filtro.data = {};
    if (query.inicio) filtro.data.$gte = new Date(`${query.inicio}T00:00:00.000Z`);
    if (query.fim) filtro.data.$lte = new Date(`${query.fim}T23:59:59.999Z`);
  }
  return filtro;
}

function idValido(req, res, next) {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ erro: 'ID inválido' });
  }
  next();
}

// GET /api/movimentacoes/categorias -> lista de categorias aceitas
router.get('/categorias', (req, res) => {
  res.json(CATEGORIAS);
});

// GET /api/movimentacoes/resumo -> totais de receitas, despesas e saldo
router.get('/resumo', async (req, res, next) => {
  try {
    const totais = await Movimentacao.aggregate([
      { $match: montarFiltro(req.query) },
      { $group: { _id: '$tipo', total: { $sum: '$valor' } } },
    ]);
    const receitas = totais.find((t) => t._id === 'receita')?.total ?? 0;
    const despesas = totais.find((t) => t._id === 'despesa')?.total ?? 0;
    res.json({ receitas, despesas, saldo: receitas - despesas });
  } catch (err) {
    next(err);
  }
});

// GET /api/movimentacoes -> lista (com filtros opcionais)
router.get('/', async (req, res, next) => {
  try {
    const movimentacoes = await Movimentacao.find(montarFiltro(req.query)).sort({ data: -1, createdAt: -1 });
    res.json(movimentacoes);
  } catch (err) {
    next(err);
  }
});

// GET /api/movimentacoes/:id
router.get('/:id', idValido, async (req, res, next) => {
  try {
    const mov = await Movimentacao.findById(req.params.id);
    if (!mov) return res.status(404).json({ erro: 'Movimentação não encontrada' });
    res.json(mov);
  } catch (err) {
    next(err);
  }
});

// POST /api/movimentacoes
router.post('/', async (req, res, next) => {
  try {
    const { descricao, tipo, categoria, valor, data } = req.body;
    const mov = await Movimentacao.create({ descricao, tipo, categoria, valor, data });
    res.status(201).json(mov);
  } catch (err) {
    next(err);
  }
});

// PUT /api/movimentacoes/:id
router.put('/:id', idValido, async (req, res, next) => {
  try {
    const { descricao, tipo, categoria, valor, data } = req.body;
    const mov = await Movimentacao.findByIdAndUpdate(
      req.params.id,
      { descricao, tipo, categoria, valor, data },
      { new: true, runValidators: true }
    );
    if (!mov) return res.status(404).json({ erro: 'Movimentação não encontrada' });
    res.json(mov);
  } catch (err) {
    next(err);
  }
});

// DELETE /api/movimentacoes/:id
router.delete('/:id', idValido, async (req, res, next) => {
  try {
    const mov = await Movimentacao.findByIdAndDelete(req.params.id);
    if (!mov) return res.status(404).json({ erro: 'Movimentação não encontrada' });
    res.status(204).end();
  } catch (err) {
    next(err);
  }
});

module.exports = router;
