import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Burger {
  id: number;
  name: string;
}

@Injectable({
  providedIn: 'root',
})
export class BurgerService {
  private http = inject(HttpClient);
  private readonly apiUrl = 'http://localhost:8080';

  // GET /burgers -> { data: Burger[] }
  getBurgers(): Observable<{ data: Burger[] }> {
    return this.http.get<{ data: Burger[] }>(`${this.apiUrl}/burgers`);
  }

  // GET /burgers/{id} -> { data: Burger }
  getBurger(id: number): Observable<{ data: Burger }> {
    return this.http.get<{ data: Burger }>(`${this.apiUrl}/burgers/${id}`);
  }
}
