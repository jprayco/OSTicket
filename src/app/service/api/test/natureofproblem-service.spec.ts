import { TestBed } from '@angular/core/testing';

import { NatureofproblemService } from '../natureofproblem-service';

describe('NatureofproblemService', () => {
  let service: NatureofproblemService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(NatureofproblemService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
