import { Routes } from '@angular/router';
import { UsuarioLoginComponente } from './componentes/usuario/usuario-login-componente/usuario-login-componente';
import { UsuarioCadastrarComponente } from './componentes/usuario/usuario-cadastrar-componente/usuario-cadastrar-componente';
import { HomeComponente } from './componentes/home/home';
import { ListaJogosComponente } from './componentes/jogo/lista-jogos-componente/lista-jogos-componente';
import { JogoItemComponente } from './componentes/jogo/jogo-item-componente/jogo-item-componente';
import { UsuarioItemComponente } from './componentes/usuario/usuario-item-componente/usuario-item-componente';
import { ComprasCarrinhoComponente } from './componentes/compra/compras-carrinho-componente/compras-carrinho-componente';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'usuario/login',
    pathMatch: 'full',
  },
  { path: 'usuario/login', component: UsuarioLoginComponente },
  { path: 'usuario/cadastrar', component: UsuarioCadastrarComponente },
  { path: 'home/:id', component: HomeComponente },
  { path: 'jogos/:id', component: ListaJogosComponente },
  { path: 'usuario/:id', component: UsuarioItemComponente },
  { path: 'carrinho/:id', component: ComprasCarrinhoComponente },
  { path: 'jogos/:id/:id_jogo', component: JogoItemComponente }
];
