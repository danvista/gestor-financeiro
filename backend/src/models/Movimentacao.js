const mongoose = require('mongoose');

const CATEGORIAS = [
  'Salário',
  'Freelance',
  'Investimentos',
  'Alimentação',
  'Moradia',
  'Transporte',
  'Saúde',
  'Educação',
  'Lazer',
  'Outros',
];

const movimentacaoSchema = new mongoose.Schema(
  {
    descricao: {
      type: String,
      required: [true, 'A descrição é obrigatória'],
      trim: true,
      maxlength: 120,
    },
    tipo: {
      type: String,
      required: [true, 'O tipo é obrigatório'],
      enum: { values: ['receita', 'despesa'], message: 'Tipo deve ser "receita" ou "despesa"' },
    },
    categoria: {
      type: String,
      required: [true, 'A categoria é obrigatória'],
      enum: { values: CATEGORIAS, message: 'Categoria inválida' },
    },
    valor: {
      type: Number,
      required: [true, 'O valor é obrigatório'],
      min: [0.01, 'O valor deve ser maior que zero'],
    },
    data: {
      type: Date,
      required: [true, 'A data é obrigatória'],
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Movimentacao', movimentacaoSchema, 'movimentacoes');
module.exports.CATEGORIAS = CATEGORIAS;
