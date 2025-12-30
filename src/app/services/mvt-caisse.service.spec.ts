import { TestBed } from '@angular/core/testing';

import { MvtCaisseService } from './mvt-caisse.service';

describe('MvtCaisseService', () => {
  let service: MvtCaisseService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(MvtCaisseService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
