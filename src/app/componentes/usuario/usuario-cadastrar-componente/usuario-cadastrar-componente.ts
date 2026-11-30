import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { UsuarioService } from '../../../servicos/usuario.service';
import { Usuario } from '../../../Usuario';

@Component({
  imports: [RouterLink, FormsModule],
  selector: 'app-usuario-cadastrar',
  styleUrl: './usuario-cadastrar-componente.css',
  templateUrl: './usuario-cadastrar-componente.html',
})
export class UsuarioCadastrarComponente {
  private usuarioService = inject(UsuarioService);
  private cdr = inject(ChangeDetectorRef);

  cadastrar(usuario: Usuario) {
    this.usuarioService.criarUsuario(usuario).subscribe();
  }
}
