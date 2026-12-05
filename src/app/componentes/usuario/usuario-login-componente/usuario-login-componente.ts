
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { UsuarioService } from '../../../servicos/usuario/usuario-service';
import { HeaderComponente } from '../../header/header';
import { FooterComponente } from '../../footer/footer';

@Component({
  imports: [RouterLink, FormsModule, HeaderComponente, FooterComponente],
  selector: 'app-usuario-login',
  styleUrl: './usuario-login-componente.css',
  templateUrl: './usuario-login-componente.html',
})
export class UsuarioLoginComponente {

  public email: string = "";
  public senha: string = "";

  private rota = inject(Router);
  private usuarioService = inject(UsuarioService);

  mensagemErro = '';

  login() {

    if (!this.email.trim() || !this.senha.trim()) {
      this.mensagemErro = 'O preenchimento do e-mail e da senha é obrigatório!';
      return;
    }

    this.usuarioService.loginUsuario(this.email).subscribe({
      next: (usuarios) => {

        const usuarioEncontrado = usuarios.find(
          usuario => usuario.senha === this.senha
        );

        if (usuarioEncontrado) {
          alert('Login realizado com sucesso!');
          this.rota.navigate(['/home', usuarioEncontrado.id]);
        } else {
          this.mensagemErro = 'E-mail ou senha incorretos!';
        }

      },
      error: (err) => {
        console.error('Erro ao realizar login:', err);
        this.mensagemErro = 'Não foi possível realizar o login.';
      }
    });

  }
}