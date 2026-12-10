import { ChangeDetectorRef, Component, ElementRef, inject, OnInit, ViewChild } from '@angular/core';
import { CompraService } from '../../../servicos/compra/compra-service';
import { Compra } from '../../../interfaces/Compra';
import { Jogo } from '../../../interfaces/Jogo';
import { JogoService } from '../../../servicos/jogo/jogo-service';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { HeaderComponente } from '../../header/header';
import { FooterComponente } from '../../footer/footer';

@Component({
  imports: [RouterLink, HeaderComponente, FooterComponente],
  selector: 'app-compras-carrinho',
  styleUrl: './compras-carrinho-componente.css',
  templateUrl: './compras-carrinho-componente.html',
})
export class ComprasCarrinhoComponente implements OnInit {
  private route = inject(ActivatedRoute);
  private id = this.route.snapshot.paramMap.get('id');
  private compraService = inject(CompraService);
  private jogoService = inject(JogoService);
  private cdr = inject(ChangeDetectorRef);
  carrinho: Compra[] = [];
  jogosCarrinho = new Map<string, Jogo>();
  total = 0;
  @ViewChild('modalCompra') modalCompra?: ElementRef<HTMLDialogElement>;

  ngOnInit(): void {
    if (!this.id) {
      return;
    }

    this.compraService.buscarItensCarrinho(this.id).subscribe((dado) => {
      this.carrinho = dado;
      this.jogosCarrinho.clear();

      if (dado.length === 0) {
        this.total = 0;
        this.cdr.detectChanges();
        return;
      }

      const idsJogos = (dado ?? []).map((item) => String(item.id_jogo));

      this.jogoService.listarJogos(idsJogos).subscribe((jogos) => {
        const mapaJogos = new Map<string, Jogo>();
        for (const jogo of jogos) {
          mapaJogos.set(String(jogo.id), jogo);
        }

        for (const compra of dado) {
          const jogoEncontrado = mapaJogos.get(String(compra.id_jogo));
          if (jogoEncontrado && compra.id !== undefined) {
            this.jogosCarrinho.set(String(compra.id), jogoEncontrado);
            this.total += jogoEncontrado.preco;
          }
        }

        this.cdr.detectChanges();
      });
    });
  }

  removerDoCarrinho(idCompra: string): void {
    this.compraService.removerDoCarrinho(idCompra).subscribe({
      next: () => {
        this.jogosCarrinho.delete(idCompra);
        this.carrinho = this.carrinho.filter((item) => String(item.id) !== String(idCompra));
        this.recalcularTotal();
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Erro ao remover item do carrinho:', err);
      },
    });
  }

  private recalcularTotal(): void {
    let soma = 0;
    for (const jogo of this.jogosCarrinho.values()) {
      soma += Number(jogo.preco) || 0;
    }
    this.total = soma;
  }

  // 89.9 -> "R$ 89,90"
  formatarPreco(valor: number): string {
    return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  }

  finalizarCompra(): void {
    if (this.carrinho.length === 0) {
      return;
    }

    const dataAtual = new Date().toISOString();
    const comprasParaFinalizar = this.carrinho.map((compra) => ({
      ...compra,
      data_compra: compra.data_compra || dataAtual,
    }));

    this.compraService.finalizarCompra(comprasParaFinalizar).subscribe({
      next: () => {
        this.carrinho = [];
        this.jogosCarrinho.clear();
        this.total = 0;
        this.cdr.detectChanges();

        this.modalCompra?.nativeElement.showModal();
      },
      error: (err) => {
        console.error('Erro ao finalizar compra:', err);
      },
    });
  }
}
