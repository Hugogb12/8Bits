import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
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
  jogosCarrinho: Jogo[] = [];

  ngOnInit(): void {
    if(!this.id) {
      return;
    }

    this.compraService.buscarItensCarrinho(this.id).subscribe((dado) => {
      this.carrinho = dado;
      if (dado) {
        const idsJogos = dado.map((item) => String(item.id_jogo));
        if(!(idsJogos.length === 0)) {
          this.jogoService.listarJogos(idsJogos).subscribe((jogos) => {
          this.jogosCarrinho = jogos;
          this.cdr.detectChanges();
          });
        }
      }
    });
  }
}
