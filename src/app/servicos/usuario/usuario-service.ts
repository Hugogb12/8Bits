import { inject, Service } from '@angular/core';
import { Observable } from 'rxjs';
import { Usuario } from '../../Usuario';
import { HttpClient } from '@angular/common/http';

@Service()
export class UsuarioService {
    urlAPI = "http://localhost:3000/usuarios";
    private http = inject(HttpClient);

    criarUsuario(usuario: Usuario): Observable<Usuario> {
      return this.http.post<Usuario>(this.urlAPI, usuario)
    }

    loginUsuario(email: string): Observable<Usuario[]> {
      return this.http.get<Usuario[]>(`${this.urlAPI}?email=${email}`);
    }

    editarUsuario(usuario: Usuario): Observable<Usuario> {
      return this.http.put<Usuario>(this.urlAPI, usuario);
    }

    excluirUsuario(id_usuario: string): Observable<Usuario> {
      return this.http.delete<Usuario>(`${this.urlAPI}?id=${id_usuario}`);
    }
}

