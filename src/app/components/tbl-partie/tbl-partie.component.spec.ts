import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TblPartieComponent } from './tbl-partie.component';

describe('TblPartieComponent', () => {
  let component: TblPartieComponent;
  let fixture: ComponentFixture<TblPartieComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TblPartieComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TblPartieComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
