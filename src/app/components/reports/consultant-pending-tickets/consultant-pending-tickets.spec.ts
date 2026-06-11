import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ConsultantPendingTickets } from './consultant-pending-tickets';

describe('ConsultantPendingTickets', () => {
  let component: ConsultantPendingTickets;
  let fixture: ComponentFixture<ConsultantPendingTickets>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ConsultantPendingTickets]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ConsultantPendingTickets);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
