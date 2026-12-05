import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { JogoService } from '../../../servicos/jogo/jogo-service';
import { Jogo } from '../../../interfaces/Jogo';
import { FormsModule } from '@angular/forms';
import { HeaderComponente } from '../../header/header';
import { FooterComponente } from '../../footer/footer';

@Component({
  imports: [RouterLink, FormsModule, HeaderComponente, FooterComponente],
  selector: 'app-lista-jogos-componente',
  styleUrl: './lista-jogos-componente.css',
  templateUrl: './lista-jogos-componente.html',
})
export class ListaJogosComponente {
  private route = inject(ActivatedRoute);
  id = this.route.snapshot.paramMap.get('id');
  private jogoService = inject(JogoService);
  private cdr = inject(ChangeDetectorRef);

  jogos: Jogo[] = [];
  generos: Set<string> = new Set<string>();
  generoSelecionado = 'todos';
  faixaPrecoSelecionada: string = 'todas';
  jogosFiltrados: Jogo[] = [];

  ngOnInit(): void {
    this.jogoService.listarJogos().subscribe((dado) => {
      this.jogos = dado;
      this.generos.clear();
      this.jogos.forEach((jogo) => {
        (jogo.generos ?? []).forEach((genero) => {
          this.generos.add(genero);
        });
      });
      this.aplicarFiltros();
      this.cdr.detectChanges();
    });
  }

  filtrarPorGenero(): void {
    this.aplicarFiltros();
  }

  filtrarPorPreco(): void {
    this.aplicarFiltros();
  }

  aplicarFiltros(): void {
    this.jogosFiltrados = this.jogos.filter((jogo) => {
      const bateGenero =
        this.generoSelecionado === 'todos' || (jogo.generos ?? []).includes(this.generoSelecionado);

      const preco = Number(jogo.preco);
      let batePreco = true;

      switch (this.faixaPrecoSelecionada) {
        case 'ate-100':
          batePreco = preco <= 100;
          break;
        case '100-200':
          batePreco = preco > 100 && preco <= 200;
          break;
        case 'acima-200':
          batePreco = preco > 200;
          break;
        default:
          batePreco = true;
          break;
      }

      return bateGenero && batePreco;
    });

    this.cdr.detectChanges();
  }

  limparFiltros(): void {
    this.generoSelecionado = 'todos';
    this.faixaPrecoSelecionada = 'todas';
    this.aplicarFiltros();
  }
}
