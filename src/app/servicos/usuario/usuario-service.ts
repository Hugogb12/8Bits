import { inject, Service } from '@angular/core';
import { Observable } from 'rxjs';
import { Usuario } from '../../interfaces/Usuario';
import { HttpClient } from '@angular/common/http';

@Service()
export class UsuarioService {
  urlAPI = 'http://localhost:3000/usuarios';
  private http = inject(HttpClient);

  criarUsuario(usuario: Usuario): Observable<Usuario> {
    return this.http.post<Usuario>(this.urlAPI, usuario);
  }

  loginUsuario(email: string): Observable<Usuario[]> {
    return this.http.get<Usuario[]>(`${this.urlAPI}?email=${email}`);
  }

  buscarUsuarioPorId(id_usuario: string): Observable<Usuario> {
    return this.http.get<Usuario>(`${this.urlAPI}/${id_usuario}`);
  }

  editarUsuario(usuario: Usuario): Observable<Usuario> {
    return this.http.put<Usuario>(`${this.urlAPI}/${usuario.id}`, usuario);
  }

  excluirUsuario(id_usuario: string): Observable<Usuario> {
    return this.http.delete<Usuario>(`${this.urlAPI}/${id_usuario}`);
  }
}
