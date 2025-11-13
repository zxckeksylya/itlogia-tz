import { Component, inject } from '@angular/core';
import { NameInput } from '../../../../core/components/inputs/name-input/name-input';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { AddressInput } from '../../../../core/components/inputs/address-input/address-input';
import { PhoneInput } from '../../../../core/components/inputs/phone-input/phone-input';

@Component({
  selector: 'app-feedback-form',
  imports: [NameInput, ReactiveFormsModule, AddressInput, PhoneInput],
  templateUrl: './feedback-form.html',
  styleUrl: './feedback-form.css',
})
export class FeedbackForm {
  private fb = inject(FormBuilder);

  form = this.fb.group({
    name: ['', [Validators.required]],
    address: ['', [Validators.required, Validators.email]],
    phone: ['', [Validators.required]],
  });
}
