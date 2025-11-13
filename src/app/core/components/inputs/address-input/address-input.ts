import { Component } from '@angular/core';
import { BaseInput } from '../base-input.class';
import { ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-address-input',
  imports: [ReactiveFormsModule],
  templateUrl: './address-input.html',
  styleUrl: './address-input.css',
})
export class AddressInput extends BaseInput {}
