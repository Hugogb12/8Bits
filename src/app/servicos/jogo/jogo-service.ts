import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Jogo } from '../../Jogo';
import { Observable } from 'rxjs';

@Service()
export class JogoService {
  urlAPI = "http://localhost:3000/jogos";
  private http = inject(HttpClient);

  jogos: Jogo[] = []

  listarJogos(): Observable<Jogo[]> {
    return this.http.get<Jogo[]>(this.urlAPI);
  }
}
