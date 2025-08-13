import { Component, inject } from '@angular/core';
import { Validators, FormBuilder, ReactiveFormsModule } from '@angular/forms';
@Component({
  selector: 'app-form-builder-practice',
  imports: [ReactiveFormsModule],
  templateUrl: './form-builder-practice.html',
  styleUrl: './form-builder-practice.scss',
})
export class FormBuilderPractice {
  private formBuilder = inject(FormBuilder);

  profileForm = this.formBuilder.group({
    firstName: ['', Validators.required],
    lastName: ['', Validators.required],
  });

  onSubmit() {
    //TODO: Obtener valor de formBuilder
    console.warn();
  }
}
