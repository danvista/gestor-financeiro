import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { API_URL } from '../api.config';
import { Filtros, Movimentacao, Resumo } from '../models/movimentacao';

/** Serviço responsável por consumir a API REST de movimentações. */
@Injectable({
  providedIn: 'root',
})
export class MovimentacaoService {
  private readonly http = inject(HttpClient);
  private readonly url = `${API_URL}/movimentacoes`;

  listar(filtros: Filtros = {}): Observable<Movimentacao[]> {
    return this.http.get<Movimentacao[]>(this.url, { params: this.params(filtros) });
  }

  resumo(filtros: Filtros = {}): Observable<Resumo> {
    return this.http.get<Resumo>(`${this.url}/resumo`, { params: this.params(filtros) });
  }

  buscar(id: string): Observable<Movimentacao> {
    return this.http.get<Movimentacao>(`${this.url}/${id}`);
  }

  criar(mov: Movimentacao): Observable<Movimentacao> {
    return this.http.post<Movimentacao>(this.url, mov);
  }

  atualizar(id: string, mov: Movimentacao): Observable<Movimentacao> {
    return this.http.put<Movimentacao>(`${this.url}/${id}`, mov);
  }

  excluir(id: string): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`);
  }

  private params(filtros: Filtros): HttpParams {
    let params = new HttpParams();
    for (const [chave, valor] of Object.entries(filtros)) {
      if (valor) params = params.set(chave, valor);
    }
    return params;
  }
}
