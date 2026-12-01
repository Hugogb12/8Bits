import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { UsuarioLoginComponente } from './componentes/usuario/usuario-login-componente/usuario-login-componente';
import { UsuarioCadastrarComponente } from './componentes/usuario/usuario-cadastrar-componente/usuario-cadastrar-componente';
import { HeaderComponente } from './componentes/header/header';
import { FooterComponente } from './componentes/footer/footer';
import { ListaJogosComponente } from './componentes/jogo/lista-jogos-componente/lista-jogos-componente';

@Component({
  imports: [RouterOutlet, UsuarioLoginComponente, UsuarioCadastrarComponente, HeaderComponente, FooterComponente, ListaJogosComponente],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  title = '8Bits';
}
