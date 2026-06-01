import { TestBed } from '@angular/core/testing';

import { SlaReportService } from '../sla-report-service';

describe('SlaReportService', () => {
  let service: SlaReportService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SlaReportService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
