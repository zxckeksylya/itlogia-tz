import { Component } from '@angular/core';
import { Hero } from './components/hero/hero';
import { Catalog } from './components/catalog/catalog';
import { FeedbackForm } from './components/feedback-form/feedback-form';

@Component({
  selector: 'app-main',
  imports: [Hero, Catalog, FeedbackForm],
  templateUrl: './main.html',
  styleUrl: './main.css',
})
export class Main {}
