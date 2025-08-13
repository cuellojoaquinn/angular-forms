import { Component, inject } from '@angular/core';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators,
  FormArray,
} from '@angular/forms';

@Component({
  selector: 'app-form-array-dinamic',
  imports: [ReactiveFormsModule],
  templateUrl: './form-array-dinamic.html',
  styleUrl: './form-array-dinamic.scss',
})
export class FormArrayDinamic {
  private formBuilder = inject(FormBuilder);

  profileForm = this.formBuilder.group({
    firstName: ['', Validators.required],
    lastName: ['', Validators.required],
    aliases: this.formBuilder.array([this.formBuilder.control('')]),
  });

  //Obtener acceso al array de instancias dentro de aliases. Retorna un AbstractControl
  get aliases() {
    return this.profileForm.get('aliases') as FormArray;
  }

  addAlias() {
    this.aliases.push(this.formBuilder.control(''));
  }

  onSubmit() {
    //TODO: Obtener valor de formBuilder
    console.warn();
  }
}
