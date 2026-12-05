import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { HeaderComponente } from '../../header/header';
import { FooterComponente } from '../../footer/footer';
import { ActivatedRoute } from '@angular/router';
import { JogoService } from '../../../servicos/jogo/jogo-service';
import { Jogo } from '../../../interfaces/Jogo';

@Component({
  imports: [HeaderComponente, FooterComponente],
  selector: 'app-jogo-item-componente',
  styleUrl: './jogo-item-componente.css',
  templateUrl: './jogo-item-componente.html',
})
export class JogoItemComponente implements OnInit {
  private route = inject(ActivatedRoute);
  id = this.route.snapshot.paramMap.get('id');
  id_jogo = this.route.snapshot.paramMap.get('id_jogo');
  private jogoService = inject(JogoService);
  private cdr = inject(ChangeDetectorRef);
  
  jogo: Jogo = {
    nome: '',
    generos: [],
    classificacao: '',
    modo_de_jogo: '',
    img: '',
    img_gameplay: [],
    preco: 0
  };

  ngOnInit(): void {
    if(!this.id || !this.id_jogo) {
      return;
    }

    this.jogoService.buscarJogoPorId(this.id_jogo).subscribe((dado) => {
      this.jogo = dado;
      this.cdr.detectChanges();
    });
  }
}
