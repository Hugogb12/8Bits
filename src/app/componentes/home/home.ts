import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { JogoService } from '../../servicos/jogo/jogo-service';
import { CompraService } from '../../servicos/compra/compra-service';
import { Jogo } from '../../interfaces/Jogo';
import { Compra } from '../../interfaces/Compra';
import { HeaderComponente } from '../header/header';
import { FooterComponente } from '../footer/footer';

@Component({
  imports: [RouterLink, HeaderComponente, FooterComponente],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class HomeComponente implements OnInit {
  private route = inject(ActivatedRoute);
  id = this.route.snapshot.paramMap.get('id');
  private jogoService = inject(JogoService);
  private compraService = inject(CompraService);
  private cdr = inject(ChangeDetectorRef);
  jogos: Jogo[] = [];
  jogosDestaque: Jogo[] = [];

  ngOnInit(): void {
    this.jogoService.listarJogos().subscribe((dado) => {
      this.jogos = dado;
      this.jogosDestaque = this.sortearDestaques(dado, 3);
      this.cdr.detectChanges();
    });
  }

  private sortearDestaques(lista: Jogo[], quantidade: number): Jogo[] {
    if (lista.length === 0) return [];

    const limite = Math.min(quantidade, lista.length);
    const indicesUsados = new Set<number>();
    const escolhidos: Jogo[] = [];

    while (escolhidos.length < limite) {
      const j = Math.floor(Math.random() * lista.length);
      if (!indicesUsados.has(j)) {
        indicesUsados.add(j);
        escolhidos.push(lista[j]);
      }
    }

    return escolhidos;
  }

  // 89.9 -> "R$ 89,90"
  formatarPreco(valor: number): string {
    return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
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