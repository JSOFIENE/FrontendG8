import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModalClotureComponent } from './modal-cloture.component';

describe('ModalClotureComponent', () => {
  let component: ModalClotureComponent;
  let fixture: ComponentFixture<ModalClotureComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ModalClotureComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ModalClotureComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
