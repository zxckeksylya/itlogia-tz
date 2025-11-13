import { Component, inject } from '@angular/core';
import { PizzaCard } from '../../../../core/components/pizza-card/pizza-card';
import { PizzaService } from '../../../../core/services/pizza-service';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-catalog',
  imports: [PizzaCard, AsyncPipe],
  templateUrl: './catalog.html',
  styleUrl: './catalog.css',
})
export class Catalog {
  private pizzasService = inject(PizzaService);
  public pizzas$ = this.pizzasService.getPizzas();
}
