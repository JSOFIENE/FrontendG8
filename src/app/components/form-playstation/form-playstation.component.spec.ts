import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormPlaystationComponent } from './form-playstation.component';

describe('FormPlaystationComponent', () => {
  let component: FormPlaystationComponent;
  let fixture: ComponentFixture<FormPlaystationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ FormPlaystationComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormPlaystationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
