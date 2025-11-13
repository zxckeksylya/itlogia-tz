import { Component, EventEmitter, Input, Output } from '@angular/core';
import { ImageModalDirective } from '../../directives/image-modal';

@Component({
  selector: 'app-pizza-card',
  imports: [ImageModalDirective],
  templateUrl: './pizza-card.html',
  styleUrl: './pizza-card.css',
})
export class PizzaCard {
  @Input() title: string = '';
  @Input() description: string = '';

  @Input() imgAsset: string = '';

  @Output() addBasket = new EventEmitter();
}
