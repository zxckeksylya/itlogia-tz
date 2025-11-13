import { Component } from '@angular/core';
import { ImageModalDirective } from '../../../../core/directives/image-modal';

@Component({
  selector: 'app-hero',
  imports: [ImageModalDirective],
  templateUrl: './hero.html',
  styleUrl: './hero.css',
})
export class Hero {}
