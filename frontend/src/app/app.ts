import { Component, OnInit, inject, signal, viewChild } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { forkJoin } from 'rxjs';
import { MovimentacaoService } from './services/movimentacao';
import { Filtros, Movimentacao, Resumo } from './models/movimentacao';
import { ResumoComponent } from './components/resumo/resumo';
import { MovimentacaoFormComponent } from './components/movimentacao-form/movimentacao-form';
import { MovimentacaoListaComponent } from './components/movimentacao-lista/movimentacao-lista';

@Component({
  selector: 'app-root',
  imports: [ResumoComponent, MovimentacaoFormComponent, MovimentacaoListaComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App implements OnInit {
  private readonly service = inject(MovimentacaoService);
  private readonly formulario = viewChild.required(MovimentacaoFormComponent);

  readonly movimentacoes = signal<Movimentacao[]>([]);
  readonly resumo = signal<Resumo>({ receitas: 0, despesas: 0, saldo: 0 });
  readonly emEdicao = signal<Movimentacao | null>(null);
  readonly carregando = signal(false);
  readonly salvando = signal(false);
  readonly erro = signal('');

  private filtros: Filtros = {};

  ngOnInit(): void {
    this.carregar();
  }

  carregar(): void {
    this.carregando.set(true);
    forkJoin({
      lista: this.service.listar(this.filtros),
      resumo: this.service.resumo(this.filtros),
    }).subscribe({
      next: ({ lista, resumo }) => {
        this.movimentacoes.set(lista);
        this.resumo.set(resumo);
        this.erro.set('');
        this.carregando.set(false);
      },
      error: (e) => {
        this.mostrarErro(e);
        this.carregando.set(false);
      },
    });
  }

  filtrar(filtros: Filtros): void {
    this.filtros = filtros;
    this.carregar();
  }

  salvar(mov: Movimentacao): void {
    const atual = this.emEdicao();
    const req = atual?._id ? this.service.atualizar(atual._id, mov) : this.service.criar(mov);
    this.salvando.set(true);
    req.subscribe({
      next: () => {
        this.salvando.set(false);
        this.emEdicao.set(null);
        this.formulario().limpar();
        this.carregar();
      },
      error: (e) => {
        this.salvando.set(false);
        this.mostrarErro(e);
      },
    });
  }

  editar(mov: Movimentacao): void {
    this.emEdicao.set(mov);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  excluir(mov: Movimentacao): void {
    if (!mov._id || !confirm(`Excluir "${mov.descricao}"?`)) return;
    this.service.excluir(mov._id).subscribe({
      next: () => {
        if (this.emEdicao()?._id === mov._id) this.emEdicao.set(null);
        this.carregar();
      },
      error: (e) => this.mostrarErro(e),
    });
  }

  private mostrarErro(e: HttpErrorResponse): void {
    if (e.status === 0) {
      this.erro.set('Não foi possível conectar à API. Verifique se o backend está rodando em http://localhost:3000.');
    } else {
      const detalhes = e.error?.detalhes?.join(', ');
      this.erro.set(detalhes || e.error?.erro || 'Erro inesperado.');
    }
  }
}
