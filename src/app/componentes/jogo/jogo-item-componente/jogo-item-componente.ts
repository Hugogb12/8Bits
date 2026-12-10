import { ChangeDetectorRef, Component, ElementRef, inject, OnInit, ViewChild } from '@angular/core';
import { HeaderComponente } from '../../header/header';
import { FooterComponente } from '../../footer/footer';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { JogoService } from '../../../servicos/jogo/jogo-service';
import { Jogo } from '../../../interfaces/Jogo';
import { CompraService } from '../../../servicos/compra/compra-service';
import { Compra } from '../../../interfaces/Compra';

@Component({
  imports: [RouterLink, HeaderComponente, FooterComponente],
  selector: 'app-jogo-item-componente',
  styleUrl: './jogo-item-componente.css',
  templateUrl: './jogo-item-componente.html',
})
export class JogoItemComponente implements OnInit {
  private route = inject(ActivatedRoute);
  id = this.route.snapshot.paramMap.get('id');
  id_jogo = this.route.snapshot.paramMap.get('id_jogo');
  private jogoService = inject(JogoService);
  private compraService = inject(CompraService);
  private cdr = inject(ChangeDetectorRef);
  @ViewChild('modalCarrinho') modalCarrinho?: ElementRef<HTMLDialogElement>;
  modalTitulo = '';
  modalMensagem = '';
  modalStatus: 'sucesso' | 'aviso' | 'erro' = 'sucesso';

  jogo: Jogo = {
    nome: '',
    descricao: '',
    generos: [],
    classificacao: '',
    modo_de_jogo: [],
    img: '',
    img_gameplay: [],
    preco: 0,
  };
  imagens: string[] = [];

  ngOnInit(): void {
    if (!this.id || !this.id_jogo) {
      return;
    }

    this.jogoService.buscarJogoPorId(this.id_jogo).subscribe((dado) => {
      this.jogo = dado;
      this.imagens.push(this.jogo.img);
      this.jogo.img_gameplay.forEach((imagem) => {
        this.imagens.push(imagem);
      });
      this.cdr.detectChanges();
    });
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

  // 89.9 -> "R$ 89,90"
  formatarPreco(valor: number): string {
    return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  }
}
