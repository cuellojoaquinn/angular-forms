import { Component } from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  ReactiveFormsModule,
  ValidationErrors,
  ValidatorFn,
  Validators,
} from '@angular/forms';
import { passwordPatternValidator } from '../../shared/forbiddenPasswordValidator';

@Component({
  selector: 'app-custom-validator',
  imports: [ReactiveFormsModule],
  templateUrl: './custom-validator.html',
  styleUrl: './custom-validator.scss',
})
export class CustomValidator {
  fb = new FormBuilder();

  form = this.fb.nonNullable.group({
    password: this.fb.control('', [
      Validators.required,
      passwordPatternValidator(
        /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[a-zA-Z]).{8,}$/
      ),
    ]),
  });

  get password() {
    return this.form.get('password');
  }
  onSubmit() {
    console.log(this.form.value);
  }
}
