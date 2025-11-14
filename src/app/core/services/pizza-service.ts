import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { concatMap, of, timer } from 'rxjs';

export interface Pizza {
  id: number;
  title: string;
  description: string;
  link: '';
}

@Injectable({
  providedIn: 'root',
})
export class PizzaService {
  private baseUrl = 'assets/mock-data';

  private http = inject(HttpClient);

  getPizzas() {
    return this.http.get<Pizza[]>(`${this.baseUrl}/pizzas.json`);
  }

  createOrder(value: { name: string; address: string; phone: string }) {
    return timer(1000).pipe(concatMap(() => of(null)));
  }
}
