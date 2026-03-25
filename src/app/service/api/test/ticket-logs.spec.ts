import { TestBed } from '@angular/core/testing';

import { TicketLogs } from '../ticket-logs';

describe('TicketLogs', () => {
  let service: TicketLogs;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TicketLogs);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
