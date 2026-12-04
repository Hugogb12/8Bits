import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Observable } from 'rxjs';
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

  finalizarCompra(compras: Compra[]): Observable<Compra[]> {
    return this.http.put<Compra[]>(this.urlAPI, compras);
  }
}
