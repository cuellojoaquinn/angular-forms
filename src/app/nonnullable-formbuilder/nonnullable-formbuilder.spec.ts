import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NonnullableFormbuilder } from './nonnullable-formbuilder';

describe('NonnullableFormbuilder', () => {
  let component: NonnullableFormbuilder;
  let fixture: ComponentFixture<NonnullableFormbuilder>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NonnullableFormbuilder]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NonnullableFormbuilder);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
