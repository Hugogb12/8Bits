import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { JogoService } from '../../../servicos/jogo/jogo-service';
import { Jogo } from '../../../Jogo';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [RouterLink, FormsModule],
  selector: 'app-lista-jogos-componente',
  styleUrl: './lista-jogos-componente.css',
  templateUrl: './lista-jogos-componente.html',
})
export class ListaJogosComponente {
  private jogoService = inject(JogoService);
  private cdr = inject(ChangeDetectorRef);

  jogos: Jogo[] = [];
  jogosFiltrados: Jogo[] = [];

  faixaPreco: string = 'todos';

  ngOnInit(): void {
    this.jogoService.listarJogos().subscribe((dado) => {
      this.jogos = dado;
      this.jogosFiltrados = dado;

      this.cdr.detectChanges();
    });
  }

  filtrarPorPreco(): void {
    switch (this.faixaPreco) {

      case 'ate-100':
        this.jogosFiltrados = this.jogos.filter(
          jogo => Number(jogo.preco) <= 100
        );
        break;

      case '100-200':
        this.jogosFiltrados = this.jogos.filter(
          jogo => Number(jogo.preco) > 100 && Number(jogo.preco) <= 200
        );
        break;

      case 'acima-200':
        this.jogosFiltrados = this.jogos.filter(
          jogo => Number(jogo.preco) > 200
        );
        break;

      default:
        this.jogosFiltrados = [...this.jogos];
        break;
    }
  }
}