import { Directive, Host, Input, OnDestroy, OnInit, Optional, Self } from '@angular/core';
import { ControlValueAccessor, FormControl, NgControl } from '@angular/forms';
import { Subject, takeUntil } from 'rxjs';

@Directive()
export class BaseInput implements OnInit, OnDestroy, ControlValueAccessor {
  @Input() placeholder = '';

  public formControl = new FormControl();

  private destroy$ = new Subject<void>();

  constructor(@Optional() @Self() protected ngControl: NgControl) {
    this.ngControl.valueAccessor = this;
  }
  ngOnInit(): void {
    this.onInputValueChanges();
  }
  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
  writeValue(obj: any): void {
    this.formControl.setValue(obj, { emitEvent: false });
  }
  public registerOnChange(fn: (value: any) => void): void {
    this.onChange = fn;
  }

  public registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  public setDisabledState(isDisabled: boolean): void {
    if (isDisabled) {
      this.formControl.disable();
    } else {
      this.formControl.enable();
    }
  }

  public onTouched: () => void = () => {};

  private onInputValueChanges(): void {
    this.formControl.valueChanges.pipe(takeUntil(this.destroy$)).subscribe((v) => {
      this.onChange(v);
    });
  }

  private onChange: (value: any) => void = () => {};
}
