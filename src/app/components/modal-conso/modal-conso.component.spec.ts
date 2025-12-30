import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModalConsoComponent } from './modal-conso.component';

describe('ModalConsoComponent', () => {
  let component: ModalConsoComponent;
  let fixture: ComponentFixture<ModalConsoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ModalConsoComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ModalConsoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
