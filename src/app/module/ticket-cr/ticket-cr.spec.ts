import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TicketCr } from './ticket-cr';

describe('TicketCr', () => {
  let component: TicketCr;
  let fixture: ComponentFixture<TicketCr>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TicketCr]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TicketCr);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
