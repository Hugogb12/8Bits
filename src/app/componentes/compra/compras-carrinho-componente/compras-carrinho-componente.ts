import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { CompraService } from '../../../servicos/compra/compra-service';
import { Compra } from '../../../interfaces/Compra';
import { Jogo } from '../../../interfaces/Jogo';
import { JogoService } from '../../../servicos/jogo/jogo-service';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { HeaderComponente } from '../../header/header';
import { FooterComponente } from '../../footer/footer';
import { CurrencyPipe } from '@angular/common';

@Component({
  imports: [RouterLink, HeaderComponente, FooterComponente, CurrencyPipe],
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
  jogosCarrinho: Jogo[] = [];
  total = 0;

  ngOnInit(): void {
  if (!this.id) {
    return;
  }

  this.compraService.buscarItensCarrinho(this.id).subscribe((dado) => {
    this.carrinho = dado;

    const idsJogos = (dado ?? []).map((item) => String(item.id_jogo));

    if (idsJogos.length === 0) {
      this.jogosCarrinho = [];
      this.total = 0;
      this.cdr.detectChanges();
      return;
    }

    this.jogoService.listarJogos(idsJogos).subscribe((jogos) => {
      this.jogosCarrinho = jogos;

      this.total = jogos.reduce((soma, jogo) => soma + Number(jogo.preco), 0);

      this.cdr.detectChanges();
    });
  });
}
}
