import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { JogoService } from '../../servicos/jogo/jogo-service';
import { Jogo } from '../../interfaces/Jogo';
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

  adicionarAoCarrinho(produto: Jogo) {
    // depois você liga isso a um serviço de carrinho
    console.log('Adicionado ao carrinho:', produto.nome);
  }
}
