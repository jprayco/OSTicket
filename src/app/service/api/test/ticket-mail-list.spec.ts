import { TestBed } from '@angular/core/testing';

import { TicketMailList } from '../ticket-mail-list';

describe('TicketMailList', () => {
  let service: TicketMailList;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TicketMailList);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
