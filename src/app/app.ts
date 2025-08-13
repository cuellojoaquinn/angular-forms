import { Component, signal } from '@angular/core';
import { Formulario } from './formulario/formulario';
import { GrupoFormulario } from './grupo-formulario/grupo-formulario';
import { FormBuilderPractice } from './form-builder-practice/form-builder-practice';
import { FormArrayDinamic } from './form-array-dinamic/form-array-dinamic';

@Component({
  selector: 'app-root',
  imports: [Formulario, GrupoFormulario, FormBuilderPractice, FormArrayDinamic],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly title = signal('angular-forms');
}
