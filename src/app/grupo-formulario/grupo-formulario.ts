import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-grupo-formulario',
  imports: [ReactiveFormsModule],
  templateUrl: './grupo-formulario.html',
  styleUrl: './grupo-formulario.scss',
})
export class GrupoFormulario {
  profileForm = new FormGroup({
    name: new FormControl(''),
    surname: new FormControl(''),
  });

  onSubmit() {
    console.warn(this.profileForm.value);
  }
}
