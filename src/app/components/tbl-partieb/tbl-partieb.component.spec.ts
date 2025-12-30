import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TblPartiebComponent } from './tbl-partieb.component';

describe('TblPartiebComponent', () => {
  let component: TblPartiebComponent;
  let fixture: ComponentFixture<TblPartiebComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TblPartiebComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TblPartiebComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
