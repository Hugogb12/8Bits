import { ChangeDetectorRef, Component, ElementRef, inject, OnInit, ViewChild } from '@angular/core';
import { HeaderComponente } from '../../header/header';
import { FooterComponente } from '../../footer/footer';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { UsuarioService } from '../../../servicos/usuario/usuario-service';
import { Usuario } from '../../../interfaces/Usuario';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [RouterLink, FormsModule, HeaderComponente, FooterComponente],
  selector: 'app-usuario-item-componente',
  styleUrl: './usuario-item-componente.css',
  templateUrl: './usuario-item-componente.html',
})
export class UsuarioItemComponente implements OnInit {
  private route = inject(ActivatedRoute);
  id = this.route.snapshot.paramMap.get('id');
  private usuarioService = inject(UsuarioService);
  private cdr = inject(ChangeDetectorRef);
  private router = inject(Router);
  @ViewChild('modalExcluir') modalExcluir?: ElementRef<HTMLDialogElement>;

  usuario: Usuario = {
    nome: '',
    email: '',
    senha: '',
    num_celular: null,
  };
  iniciais: string = '';

  formularioUsuario: Usuario = {
    nome: '',
    email: '',
    senha: '',
    num_celular: null,
  };

  senhaAtual = '';
  novaSenha = '';
  confirmarSenha = '';
  erroSenha = '';

  ngOnInit(): void {
    if (this.id === null) {
      return;
    }

    this.usuarioService.buscarUsuarioPorId(this.id).subscribe((dado) => {
      this.usuario = { ...dado };
      this.formularioUsuario = { ...dado };
      this.iniciais = this.obterIniciais(this.usuario.nome);
      this.cdr.detectChanges();
    });
  }

  cancelarEdicao(): void {
    this.formularioUsuario = { ...this.usuario };
  }

  salvarDados(): void {
    if (!this.id) {
      return;
    }

    const usuarioAtualizado: Usuario = {
      ...this.usuario,
      ...this.formularioUsuario,
      id: this.usuario.id ?? this.id,
    };

    this.usuarioService.editarUsuario(usuarioAtualizado).subscribe({
      next: (usuarioSalvo) => {
        this.usuario = { ...usuarioSalvo };
        this.formularioUsuario = { ...usuarioSalvo };
        this.iniciais = this.obterIniciais(this.usuario.nome ?? '');
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Erro ao salvar dados:', err);
      },
    });
  }

  alterarSenha(): void {
    this.erroSenha = '';

    if (this.senhaAtual !== this.usuario.senha) {
      this.erroSenha = 'A senha atual está incorreta.';
      return;
    }

    if (this.novaSenha.length < 6) {
      this.erroSenha = 'A nova senha deve ter pelo menos 6 caracteres.';
      return;
    }

    if (this.novaSenha !== this.confirmarSenha) {
      this.erroSenha = 'As senhas não coincidem.';
      return;
    }

    if (!this.id) {
      return;
    }

    const usuarioComNovaSenha: Usuario = {
      ...this.usuario,
      id: this.usuario.id ?? this.id,
      senha: this.novaSenha,
    };

    this.usuarioService.editarUsuario(usuarioComNovaSenha).subscribe({
      next: (usuarioSalvo) => {
        this.usuario = usuarioSalvo;
        this.senhaAtual = '';
        this.novaSenha = '';
        this.confirmarSenha = '';
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Erro ao alterar senha:', err);
      },
    });
  }

  private obterIniciais(nome: string): string {
    const partes = nome.trim().split(/\s+/);

    if (partes.length === 0 || !partes[0]) return '';
    if (partes.length === 1) return partes[0][0].toUpperCase();

    const primeira = partes[0][0];
    const ultima = partes[partes.length - 1][0];

    return `${primeira}${ultima}`.toUpperCase();
  }

  excluirConta(): void {
    if (!this.id) {
      return;
    }

    this.usuarioService.excluirUsuario(this.id).subscribe({
      next: () => {
        this.modalExcluir?.nativeElement.close();
        this.router.navigate(['/']);
      },
      error: (err) => {
        console.error('Erro ao excluir conta:', err);
        this.modalExcluir?.nativeElement.close();
      },
    });
  }
}
