import { Component, effect, inject, input, output } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { CATEGORIAS, Movimentacao, TipoMovimentacao } from '../../models/movimentacao';

function hoje(): string {
  const d = new Date();
  return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
}

@Component({
  selector: 'app-movimentacao-form',
  imports: [ReactiveFormsModule],
  templateUrl: './movimentacao-form.html',
  styleUrl: './movimentacao-form.css',
})
export class MovimentacaoFormComponent {
  /** Movimentação em edição (null = nova). */
  readonly movimentacao = input<Movimentacao | null>(null);
  readonly salvando = input(false);
  readonly salvar = output<Movimentacao>();
  readonly cancelar = output<void>();

  readonly categorias = CATEGORIAS;

  private readonly fb = inject(FormBuilder);
  readonly form = this.fb.nonNullable.group({
    descricao: ['', [Validators.required, Validators.maxLength(120)]],
    tipo: ['despesa' as TipoMovimentacao, Validators.required],
    categoria: ['', Validators.required],
    valor: [null as number | null, [Validators.required, Validators.min(0.01)]],
    data: [hoje(), Validators.required],
  });

  constructor() {
    // Preenche o formulário quando uma movimentação é selecionada para edição
    effect(() => {
      const mov = this.movimentacao();
      if (mov) {
        this.form.setValue({
          descricao: mov.descricao,
          tipo: mov.tipo,
          categoria: mov.categoria,
          valor: mov.valor,
          data: mov.data.slice(0, 10),
        });
      } else {
        this.limpar();
      }
    });
  }

  enviar(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const v = this.form.getRawValue();
    this.salvar.emit({ ...v, valor: Number(v.valor) });
  }

  limpar(): void {
    this.form.reset({ descricao: '', tipo: 'despesa', categoria: '', valor: null, data: hoje() });
  }

  invalido(campo: keyof typeof this.form.controls): boolean {
    const c = this.form.controls[campo];
    return c.invalid && c.touched;
  }
}
