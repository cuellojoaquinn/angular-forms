import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormArrayDinamic } from './form-array-dinamic';

describe('FormArrayDinamic', () => {
  let component: FormArrayDinamic;
  let fixture: ComponentFixture<FormArrayDinamic>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormArrayDinamic]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormArrayDinamic);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
