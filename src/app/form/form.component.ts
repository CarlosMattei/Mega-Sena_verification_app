import { Component } from '@angular/core';
import { FormGroup, FormBuilder } from '@angular/forms';

@Component({
  selector: 'app-form',
  standalone: false,
  templateUrl: './form.component.html',
  styleUrl: './form.component.css'
})
export class FormComponent {
  FormMegaSena: FormGroup;
  resultado: string = '';

  constructor(private formBuilder: FormBuilder) {
    this.FormMegaSena = this.formBuilder.group({
      numerosJogador: [''],
      numerosMegaSena: ['']
    });
  }

  verificarResultado() {
    const jogador = this.parseNumeros(this.FormMegaSena.value.numerosJogador);
    const mega = this.parseNumeros(this.FormMegaSena.value.numerosMegaSena);

    // Validações
    if (jogador.length < 6 || jogador.length > 10) {
      this.resultado = 'O jogo do jogador deve ter entre 6 e 10 números.';
      return;
    }

    if (mega.length !== 6) {
      this.resultado = 'O resultado da Mega-Sena deve ter exatamente 6 números.';
      return;
    }

    if (this.temRepetidos(jogador) || this.temRepetidos(mega)) {
      this.resultado = 'Não é permitido números repetidos.';
      return;
    }

    // Cálculo dos acertos
    const acertos = jogador.filter(n => mega.includes(n)).length;

    // Resultado final
    if (acertos === 6) {
      this.resultado = 'Você ganhou a SENA!';
    } else if (acertos === 5) {
      this.resultado = 'Você ganhou a QUINA!';
    } else if (acertos === 4) {
      this.resultado = 'Você ganhou a QUADRA!';
    } else {
      this.resultado = `Você acertou ${acertos} números. Sem prêmio.`;
    }
  }

  // Converte string "1,2,3" em array de números
  private parseNumeros(valor: string): number[] {
    return valor
      .split(',')
      .map((n: string) => Number(n.trim()))
      .filter((n: number) => n >= 1 && n <= 60);
  }

  // Verifica se há números repetidos
  private temRepetidos(lista: number[]): boolean {
    return new Set(lista).size !== lista.length;
  }
}