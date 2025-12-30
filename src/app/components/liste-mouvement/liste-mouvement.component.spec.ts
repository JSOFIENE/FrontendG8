import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListeMouvementComponent } from './liste-mouvement.component';

describe('ListeMouvementComponent', () => {
  let component: ListeMouvementComponent;
  let fixture: ComponentFixture<ListeMouvementComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ListeMouvementComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListeMouvementComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
