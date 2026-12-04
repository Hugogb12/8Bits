import { Component } from '@angular/core';
import { HeaderComponente } from '../../header/header';
import { FooterComponente } from '../../footer/footer';

@Component({
  imports: [HeaderComponente, FooterComponente],
  selector: 'app-usuario-item-componente',
  styleUrl: './usuario-item-componente.css',
  templateUrl: './usuario-item-componente.html',
})
export class UsuarioItemComponente {}
