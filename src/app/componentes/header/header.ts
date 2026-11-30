import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class HeaderComponente {
  private router = inject(Router);

  buscar(evento: Event, termo: string) {
    evento.preventDefault(); // impede o recarregamento da página
    const busca = termo.trim();
    if (!busca) return;

    // vai para /produtos?busca=termo
    this.router.navigate(['/produtos'], { queryParams: { busca } });
  }
}