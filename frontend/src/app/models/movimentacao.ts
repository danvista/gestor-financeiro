export type TipoMovimentacao = 'receita' | 'despesa';

export interface Movimentacao {
  _id?: string;
  descricao: string;
  tipo: TipoMovimentacao;
  categoria: string;
  valor: number;
  data: string; // ISO (ex.: 2026-11-28T00:00:00.000Z) ou YYYY-MM-DD ao enviar
}

export interface Resumo {
  receitas: number;
  despesas: number;
  saldo: number;
}

export interface Filtros {
  tipo?: TipoMovimentacao | '';
  categoria?: string;
  inicio?: string;
  fim?: string;
}

/** Categorias aceitas pela API, com a cor usada na interface. */
export const CATEGORIAS: { nome: string; cor: string }[] = [
  { nome: 'Salário', cor: '#16a34a' },
  { nome: 'Freelance', cor: '#0d9488' },
  { nome: 'Investimentos', cor: '#2563eb' },
  { nome: 'Alimentação', cor: '#ea580c' },
  { nome: 'Moradia', cor: '#9333ea' },
  { nome: 'Transporte', cor: '#0891b2' },
  { nome: 'Saúde', cor: '#dc2626' },
  { nome: 'Educação', cor: '#ca8a04' },
  { nome: 'Lazer', cor: '#db2777' },
  { nome: 'Outros', cor: '#64748b' },
];

export function corDaCategoria(nome: string): string {
  return CATEGORIAS.find((c) => c.nome === nome)?.cor ?? '#64748b';
}
