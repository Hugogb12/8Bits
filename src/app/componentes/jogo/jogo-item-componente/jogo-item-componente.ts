import { Component } from '@angular/core';
import { HeaderComponente } from '../../header/header';
import { FooterComponente } from '../../footer/footer';

@Component({
  imports: [HeaderComponente, FooterComponente],
  selector: 'app-jogo-item-componente',
  styleUrl: './jogo-item-componente.css',
  templateUrl: './jogo-item-componente.html',
})
export class JogoItemComponente {}
