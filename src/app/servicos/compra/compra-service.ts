import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { forkJoin, Observable, of } from 'rxjs';
import { Compra } from '../../interfaces/Compra';

@Service()
export class CompraService {
  urlAPI = 'http://localhost:3000/compras';
  private http = inject(HttpClient);

  adicionarAoCarrinho(compra: Compra): Observable<Compra> {
    return this.http.post<Compra>(this.urlAPI, compra);
  }

  buscarItensCarrinho(id_usuario: string): Observable<Compra[]> {
    return this.http.get<Compra[]>(`${this.urlAPI}?id_usuario=${id_usuario}&situacao=Carrinho`);
  }

  removerDoCarrinho(id_compra: string): Observable<Compra> {
    return this.http.delete<Compra>(`${this.urlAPI}/${id_compra}`);
  }

  finalizarCompra(compras: Compra[]): Observable<Compra[]> {
    if (compras.length === 0) {
      return of([]);
    }

    const requisicoes = compras.map((compra) =>
      this.http.patch<Compra>(`${this.urlAPI}/${compra.id}`, {
        situacao: 'Comprado',
        data_compra: compra.data_compra,
      }),
    );

    return forkJoin(requisicoes);
  }
}
