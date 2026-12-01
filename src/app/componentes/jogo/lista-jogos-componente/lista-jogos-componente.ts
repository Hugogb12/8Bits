import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { JogoService } from '../../../servicos/jogo/jogo-service';
import { Jogo } from '../../../Jogo';

@Component({
  imports: [RouterLink],
  selector: 'app-lista-jogos-componente',
  styleUrl: './lista-jogos-componente.css',
  templateUrl: './lista-jogos-componente.html',
})
export class ListaJogosComponente {
  private jogoService = inject(JogoService);
  private cdr = inject(ChangeDetectorRef);
  jogos: Jogo[] = [];
  generos: Set<string> = new Set<string>();
  generoSelecionado = 'Todos';
  jogosFiltrados: Jogo[] = [];

  ngOnInit(): void {
    this.jogoService.listarJogos().subscribe((dado) => {
      this.jogos = dado;

      this.generos.clear();
      this.jogos.forEach(jogo => {
        jogo["generos"].forEach(genero => {
          this.generos.add(genero);
        })
      });

      this.aplicarFiltros();

      this.cdr.detectChanges();
    });
  }

  aoMudarGenero(event: Event): void {
    const select = event.target as HTMLSelectElement;
    this.generoSelecionado = select.value;
    this.aplicarFiltros();
  }

  aplicarFiltros(): void {
    if (this.generoSelecionado === 'Todos') {
      this.jogosFiltrados = [...this.jogos];
    } else {
      this.jogosFiltrados = this.jogos.filter((jogo) =>
        (jogo.generos ?? []).includes(this.generoSelecionado)
      );
    }
  }

  limparFiltros(): void {
    this.generoSelecionado = 'Todos';
    this.aplicarFiltros();
  }
}
