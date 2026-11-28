import { Component, input, output } from '@angular/core';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CATEGORIAS, Filtros, Movimentacao, corDaCategoria } from '../../models/movimentacao';

@Component({
  selector: 'app-movimentacao-lista',
  imports: [CurrencyPipe, DatePipe, FormsModule],
  templateUrl: './movimentacao-lista.html',
  styleUrl: './movimentacao-lista.css',
})
export class MovimentacaoListaComponent {
  readonly movimentacoes = input.required<Movimentacao[]>();
  readonly carregando = input(false);
  readonly editar = output<Movimentacao>();
  readonly excluir = output<Movimentacao>();
  readonly filtrar = output<Filtros>();

  readonly categorias = CATEGORIAS;
  readonly cor = corDaCategoria;

  filtros: Filtros = { tipo: '', categoria: '', inicio: '', fim: '' };

  aplicar(): void {
    this.filtrar.emit({ ...this.filtros });
  }

  /** Clique numa etiqueta de categoria: liga/desliga o filtro por ela. */
  alternarCategoria(nome: string): void {
    this.filtros.categoria = this.filtros.categoria === nome ? '' : nome;
    this.aplicar();
  }

  limpar(): void {
    this.filtros = { tipo: '', categoria: '', inicio: '', fim: '' };
    this.aplicar();
  }

  temFiltro(): boolean {
    return Object.values(this.filtros).some((v) => !!v);
  }
}
