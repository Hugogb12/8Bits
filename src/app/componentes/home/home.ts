import { ChangeDetectorRef, Component, ElementRef, inject, OnInit, ViewChild } from '@angular/core';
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
  @ViewChild('modalCarrinho') modalCarrinho?: ElementRef<HTMLDialogElement>;

  jogos: Jogo[] = [];
  jogosDestaque: Jogo[] = [];

modalTitulo = '';
  modalMensagem = '';
  modalStatus: 'sucesso' | 'aviso' | 'erro' = 'sucesso';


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

  private abrirModal(
    titulo: string,
    mensagem: string,
    status: 'sucesso' | 'aviso' | 'erro' = 'sucesso',
  ): void {
    this.modalTitulo = titulo;
    this.modalMensagem = mensagem;
    this.modalStatus = status;
    this.cdr.detectChanges();
    this.modalCarrinho?.nativeElement.showModal();
  }

  fecharModal(): void {
    this.modalCarrinho?.nativeElement.close();
  }

  adicionarAoCarrinho(jogo: Jogo): void {
    if (!this.id) {
      this.abrirModal('Login necessário', 'Faça login para adicionar jogos ao carrinho.', 'aviso');
      return;
    }

    if (!jogo.id) {
      return;
    }

    this.compraService.buscarItensCarrinho(this.id).subscribe({
      next: (itens) => {
        const jaNoCarrinho = itens.some((item) => String(item.id_jogo) === String(jogo.id));

        if (jaNoCarrinho) {
          this.abrirModal('Jogo já no carrinho', `${jogo.nome} já está no seu carrinho!`, 'aviso');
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
            this.abrirModal(
              'Adicionado ao carrinho!',
              `${jogo.nome} foi adicionado ao seu carrinho.`,
              'sucesso',
            );
          },
          error: (err) => {
            console.error('Erro ao adicionar ao carrinho:', err);
            this.abrirModal(
              'Erro ao adicionar',
              'Não foi possível adicionar o jogo ao carrinho.',
              'erro',
            );
          },
        });
      },
      error: (err) => {
        console.error('Erro ao verificar carrinho:', err);
        this.abrirModal('Erro de conexão', 'Erro ao conectar com o servidor.', 'erro');
      },
    });
  }
}