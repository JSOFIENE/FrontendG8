import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListeTablesComponent } from './liste-tables.component';

describe('ListeTablesComponent', () => {
  let component: ListeTablesComponent;
  let fixture: ComponentFixture<ListeTablesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ListeTablesComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListeTablesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
