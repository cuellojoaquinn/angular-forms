import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GrupoFormulario } from './grupo-formulario';

describe('GrupoFormulario', () => {
  let component: GrupoFormulario;
  let fixture: ComponentFixture<GrupoFormulario>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GrupoFormulario]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GrupoFormulario);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
