import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModalRechargeComponent } from './modal-recharge.component';

describe('ModalRechargeComponent', () => {
  let component: ModalRechargeComponent;
  let fixture: ComponentFixture<ModalRechargeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ModalRechargeComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ModalRechargeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
