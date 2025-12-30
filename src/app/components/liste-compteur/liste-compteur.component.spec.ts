import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListeCompteurComponent } from './liste-compteur.component';

describe('ListeCompteurComponent', () => {
  let component: ListeCompteurComponent;
  let fixture: ComponentFixture<ListeCompteurComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ListeCompteurComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListeCompteurComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
