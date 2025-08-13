import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormBuilderPractice } from './form-builder-practice';

describe('FormBuilderPractice', () => {
  let component: FormBuilderPractice;
  let fixture: ComponentFixture<FormBuilderPractice>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormBuilderPractice]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormBuilderPractice);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
