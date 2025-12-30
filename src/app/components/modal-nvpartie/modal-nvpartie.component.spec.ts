import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModalNvpartieComponent } from './modal-nvpartie.component';

describe('ModalNvpartieComponent', () => {
  let component: ModalNvpartieComponent;
  let fixture: ComponentFixture<ModalNvpartieComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ModalNvpartieComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ModalNvpartieComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
