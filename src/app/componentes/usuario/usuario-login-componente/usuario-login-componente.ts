
import { ChangeDetectorRef, Component, ElementRef, inject, ViewChild } from '@angular/core';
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
  private cdr = inject(ChangeDetectorRef);
  @ViewChild('modalLogin') modalLogin?: ElementRef<HTMLDialogElement>;

  mensagemErro = '';
  private idUsuarioLogado: string | null = null;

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

        if (usuarioEncontrado && usuarioEncontrado.id) {
          this.idUsuarioLogado = usuarioEncontrado.id;
          this.cdr.detectChanges();
          this.modalLogin?.nativeElement.showModal();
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

  irParaHome(): void {
    this.modalLogin?.nativeElement.close();

    if (this.idUsuarioLogado !== null) {
      this.rota.navigate(['/home', this.idUsuarioLogado]);
    }
  }
}