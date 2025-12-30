import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListeConsomationComponent } from './liste-consomation.component';

describe('ListeConsomationComponent', () => {
  let component: ListeConsomationComponent;
  let fixture: ComponentFixture<ListeConsomationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ListeConsomationComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListeConsomationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
