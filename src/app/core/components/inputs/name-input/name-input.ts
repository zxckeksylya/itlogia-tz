import { Component, HostListener } from '@angular/core';
import { BaseInput } from '../base-input.class';
import { ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-name-input',
  imports: [ReactiveFormsModule],
  templateUrl: './name-input.html',
  styleUrl: './name-input.css',
})
export class NameInput extends BaseInput {
  @HostListener('input', ['$event'])
  onInput(event: Event): void {
    if (event.target instanceof HTMLInputElement) {
      const input = event.target as HTMLInputElement;
      const newValue = input.value.replace(/\./g, '');
      if (newValue !== input.value) {
        input.value = newValue;
        this.formControl.setValue(newValue);
      }
    }
  }

  @HostListener('paste', ['$event'])
  onPaste(event: ClipboardEvent): void {
    event.preventDefault();
    const pastedText = event.clipboardData?.getData('text') || '';
    const cleanedText = pastedText.replace(/\./g, '');
    document.execCommand('insertText', false, cleanedText);
  }
}
