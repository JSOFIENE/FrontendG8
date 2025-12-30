import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormConsoComponent } from './form-conso.component';

describe('FormConsoComponent', () => {
  let component: FormConsoComponent;
  let fixture: ComponentFixture<FormConsoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ FormConsoComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormConsoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
