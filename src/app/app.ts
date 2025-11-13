import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ImageModalDirective } from './core/directives/image-modal';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('itlogia-tz');
}
