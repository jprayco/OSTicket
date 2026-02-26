import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TicketNav } from './ticket-nav';

describe('TicketNav', () => {
  let component: TicketNav;
  let fixture: ComponentFixture<TicketNav>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TicketNav]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TicketNav);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
