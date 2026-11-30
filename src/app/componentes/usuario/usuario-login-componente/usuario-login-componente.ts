
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { UsuarioService } from '../../../servicos/usuario.service';

@Component({
  imports: [RouterLink, FormsModule],
  selector: 'app-usuario-login',
  styleUrl: './usuario-login-componente.css',
  templateUrl: './usuario-login-componente.html',
})
export class UsuarioLoginComponente {

  public email: string = "";
  public password: string = "";

  private rota = inject(Router);
  private usuarioService = inject(UsuarioService);

  login() {

    if (!this.email.trim() || !this.password.trim()) {
      alert('O preenchimento do e-mail e da senha é obrigatório!');
      return;
    }

    this.usuarioService.login(this.email).subscribe({
      next: (usuarios) => {

        const usuarioEncontrado = usuarios.find(
          usuario => usuario.senha === this.password //faz a comparação entre o usairo cadastrado e a senha dijitada
        );

        if (usuarioEncontrado) {
          alert('Login realizado com sucesso!');
          this.rota.navigate(['/carros']); //Mudar a Rota depois pra Home
        } else {
          alert('E-mail ou senha incorretos!');
        }

      },
      error: (erro) => {
        console.error('Erro ao realizar login:', erro);
        alert('Não foi possível realizar o login.');
      }
    });

  }
}
//[(ngModel)]="email"
//[(ngModel)]="password"