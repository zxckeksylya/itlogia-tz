import { Component } from '@angular/core';
import { BaseInput } from '../base-input.class';
import { ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-phone-input',
  imports: [ReactiveFormsModule],
  templateUrl: './phone-input.html',
  styleUrl: './phone-input.css',
})
export class PhoneInput extends BaseInput {}
