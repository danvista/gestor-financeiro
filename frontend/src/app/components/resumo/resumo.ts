import { Component, input } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { Resumo } from '../../models/movimentacao';

@Component({
  selector: 'app-resumo',
  imports: [CurrencyPipe],
  templateUrl: './resumo.html',
  styleUrl: './resumo.css',
})
export class ResumoComponent {
  readonly resumo = input.required<Resumo>();
}
