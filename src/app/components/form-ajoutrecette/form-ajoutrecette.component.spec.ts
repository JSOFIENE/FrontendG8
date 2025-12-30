import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormAjoutrecetteComponent } from './form-ajoutrecette.component';

describe('FormAjoutrecetteComponent', () => {
  let component: FormAjoutrecetteComponent;
  let fixture: ComponentFixture<FormAjoutrecetteComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ FormAjoutrecetteComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormAjoutrecetteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
