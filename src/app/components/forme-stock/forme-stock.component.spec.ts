import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormeStockComponent } from './forme-stock.component';

describe('FormeStockComponent', () => {
  let component: FormeStockComponent;
  let fixture: ComponentFixture<FormeStockComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ FormeStockComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormeStockComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
