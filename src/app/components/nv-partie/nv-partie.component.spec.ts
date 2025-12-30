import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NvPartieComponent } from './nv-partie.component';

describe('NvPartieComponent', () => {
  let component: NvPartieComponent;
  let fixture: ComponentFixture<NvPartieComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ NvPartieComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NvPartieComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
