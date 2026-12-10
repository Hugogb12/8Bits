import { Component, ElementRef, inject, ViewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { UsuarioService } from '../../../servicos/usuario/usuario-service';
import { Usuario } from '../../../interfaces/Usuario';
import { HeaderComponente } from '../../header/header';
import { FooterComponente } from '../../footer/footer';

@Component({
  imports: [RouterLink, FormsModule, HeaderComponente, FooterComponente],
  selector: 'app-usuario-cadastrar',
  styleUrl: './usuario-cadastrar-componente.css',
  templateUrl: './usuario-cadastrar-componente.html',
})
export class UsuarioCadastrarComponente {
  private usuarioService = inject(UsuarioService);
  private router = inject(Router);
  @ViewChild('modalCadastro') modalCadastro?: ElementRef<HTMLDialogElement>;

  usuario: Usuario = {
    nome: '',
    email: '',
    senha: '',
    num_celular: null,
  };

  confirmarSenha = '';
  aceitouTermos = false;
  mensagemErro = '';

  cadastrar() {
    this.mensagemErro = '';

    if (!this.usuario.nome || !this.usuario.email || !this.usuario.senha) {
      this.mensagemErro = 'Preencha todos os campos obrigatórios.';
      return;
    }

    if (this.usuario.senha.length < 6) {
      this.mensagemErro = 'A senha deve ter no mínimo 6 caracteres.';
      return;
    }

    if (this.usuario.senha.trim() !== this.confirmarSenha.trim()) {
      this.mensagemErro = 'As senhas não coincidem.';
      return;
    }

    if (!this.aceitouTermos) {
      this.mensagemErro = 'Você precisa aceitar os termos de uso.';
      return;
    }

    this.usuarioService.criarUsuario(this.usuario).subscribe({
      next: () => {
        this.modalCadastro?.nativeElement.showModal();
      },
      error: (err) => {
        console.error('Erro ao cadastrar:', err);
        this.mensagemErro = 'Erro ao conectar com o servidor.';
      },
    });
  }

  irParaLogin(): void {
    this.modalCadastro?.nativeElement.close();
    this.router.navigate(['/usuario/login']);
  }
}
