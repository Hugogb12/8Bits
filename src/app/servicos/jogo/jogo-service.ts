import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Jogo } from '../../interfaces/Jogo';
import { map, Observable } from 'rxjs';

@Service()
export class JogoService {
  urlAPI = 'http://localhost:3000/jogos';
  private http = inject(HttpClient);

  listarJogos(ids?: string[]): Observable<Jogo[]> {
    return this.http.get<Jogo[]>(this.urlAPI).pipe(
      map((jogos) => {
        if (!ids || ids.length === 0) {
          return jogos;
        }
        const idsSet = new Set(ids);
        return jogos.filter((jogo) => idsSet.has(String(jogo.id)));
      }),
    );
  }

  buscarJogoPorId(id_jogo: string): Observable<Jogo> {
    return this.http.get<Jogo>(`${this.urlAPI}?id=${id_jogo}`);
  }
}
