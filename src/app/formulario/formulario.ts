import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-formulario',
  imports: [ReactiveFormsModule],
  templateUrl: './formulario.html',
  styleUrl: './formulario.scss',
})
export class Formulario {
  //Seguimiento sobre el valor y estado sobre un elemento individual
  name = new FormControl('');

  //Acceder al valor de FormControl con atributo value
  showName() {
    console.log('Nombre ingresado: ', this.name.value);
  }

  //Cambiar valor de FormControl con setValue
  changeName(newName: string) {
    this.name.setValue(newName);
  }

  clearInputName() {
    this.name.setValue('');
  }
}
