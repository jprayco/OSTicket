import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ConsultantTicketStatus } from './consultant-ticket-status';

describe('ConsultantTicketStatus', () => {
  let component: ConsultantTicketStatus;
  let fixture: ComponentFixture<ConsultantTicketStatus>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ConsultantTicketStatus]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ConsultantTicketStatus);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
