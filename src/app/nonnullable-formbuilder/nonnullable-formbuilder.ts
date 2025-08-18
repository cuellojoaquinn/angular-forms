import { Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-nonnullable-formbuilder',
  imports: [ReactiveFormsModule],
  templateUrl: './nonnullable-formbuilder.html',
  styleUrl: './nonnullable-formbuilder.scss',
})
export class NonnullableFormbuilder {
  fb = new FormBuilder();

  //Haciendo uso de nonNullable
  form = this.fb.nonNullable.group({
    name: [''],
    email: ['', Validators.email],
    password: ['', Validators.required],
  });

  onSubmit() {
    console.log(this.form.value);
  }
}
