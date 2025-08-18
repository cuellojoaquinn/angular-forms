import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export function passwordPatternValidator(pattern: RegExp): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    if (!control.value) return null; // no validar si está vacío (lo maneja Validators.required)

    const valid = pattern.test(control.value);
    return valid ? null : { patternMismatch: { value: control.value } };
  };
}
