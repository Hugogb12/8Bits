import { Routes } from '@angular/router';
import { UsuarioLoginComponente } from './componentes/usuario/usuario-login-componente/usuario-login-componente';
import { UsuarioCadastrarComponente } from './componentes/usuario/usuario-cadastrar-componente/usuario-cadastrar-componente';
import { HomeComponente } from './componentes/home/home';
import { ListaJogosComponente } from './componentes/jogo/lista-jogos-componente/lista-jogos-componente';

export const routes: Routes = [
    {path: '', component: HomeComponente},
    {path: 'usuario/login', component: UsuarioLoginComponente},
    {path: 'usuario/cadastrar', component: UsuarioCadastrarComponente},
    {path: 'jogos', component: ListaJogosComponente}
];
