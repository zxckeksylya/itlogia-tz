import { Component, inject } from '@angular/core';
import { NameInput } from '../../../../core/components/inputs/name-input/name-input';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { AddressInput } from '../../../../core/components/inputs/address-input/address-input';
import { PhoneInput } from '../../../../core/components/inputs/phone-input/phone-input';
import { PizzaService } from '../../../../core/services/pizza-service';

@Component({
  selector: 'app-feedback-form',
  imports: [NameInput, ReactiveFormsModule, AddressInput, PhoneInput],
  templateUrl: './feedback-form.html',
  styleUrl: './feedback-form.css',
})
export class FeedbackForm {
  private fb = inject(FormBuilder);

  private pizzaService = inject(PizzaService);

  form = this.fb.group({
    name: ['', [Validators.required]],
    address: ['', [Validators.required, Validators.email]],
    phone: ['', [Validators.required]],
  });

  public onSubmit() {
    this.form.markAllAsTouched();

    if (this.form.invalid) {
      const errors = Object.entries(this.form.controls).reduce<{ name: string; error: string }[]>(
        (prev, curr) => {
          if (curr[1].errors) {
            const result = Object.keys(curr[1].errors).map((error) => ({ name: curr[0], error }));
            return [...prev, ...result];
          }
          return prev;
        },
        []
      );

      errors.forEach((errorObj) => {
        alert(`поле ${errorObj.name} содержит ошибку ${errorObj.error}`);
      });

      return;
    }
    this.form.disable();

    const result = this.form.getRawValue();
    const formattedData = {
      name: result.name ?? '',
      address: result.address ?? '',
      phone: result.phone ?? '',
    };
    this.pizzaService.createOrder(formattedData).subscribe(() => {
      console.log('mmm');
      this.form.enable();
      alert('Спасибо за заказ');
    });
  }
}
