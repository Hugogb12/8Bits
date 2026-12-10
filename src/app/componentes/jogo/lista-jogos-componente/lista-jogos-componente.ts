import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { JogoService } from '../../../servicos/jogo/jogo-service';
import { CompraService } from '../../../servicos/compra/compra-service';
import { Jogo } from '../../../interfaces/Jogo';
import { Compra } from '../../../interfaces/Compra';
import { FormsModule } from '@angular/forms';
import { HeaderComponente } from '../../header/header';
import { FooterComponente } from '../../footer/footer';

@Component({
  imports: [RouterLink, FormsModule, HeaderComponente, FooterComponente],
  selector: 'app-lista-jogos-componente',
  styleUrl: './lista-jogos-componente.css',
  templateUrl: './lista-jogos-componente.html',
})
export class ListaJogosComponente implements OnInit {
  private route = inject(ActivatedRoute);
  id = this.route.snapshot.paramMap.get('id');
  private jogoService = inject(JogoService);
  private compraService = inject(CompraService);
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

  adicionarAoCarrinho(jogo: Jogo): void {
    if (!this.id) {
      alert('Faça login para adicionar jogos ao carrinho.');
      return;
    }

    if (!jogo.id) {
      return;
    }

    this.compraService.buscarItensCarrinho(this.id).subscribe({
      next: (itens) => {
        const jaNoCarrinho = itens.some((item) => String(item.id_jogo) === String(jogo.id));

        if (jaNoCarrinho) {
          alert(`${jogo.nome} já está no seu carrinho!`);
          return;
        }

        const novaCompra: Compra = {
          id_usuario: this.id!,
          id_jogo: jogo.id!,
          data_compra: null,
          situacao: 'Carrinho',
          preco_pago: Number(jogo.preco),
        };

        this.compraService.adicionarAoCarrinho(novaCompra).subscribe({
          next: () => {
            alert(`${jogo.nome} adicionado ao carrinho!`);
          },
          error: (err) => {
            console.error('Erro ao adicionar ao carrinho:', err);
            alert('Não foi possível adicionar o jogo ao carrinho.');
          },
        });
      },
      error: (err) => {
        console.error('Erro ao verificar carrinho:', err);
        alert('Erro ao conectar com o servidor.');
      },
    });
  }
}