import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TicketNavItem } from './ticket-nav-item';

describe('TicketNavItem', () => {
  let component: TicketNavItem;
  let fixture: ComponentFixture<TicketNavItem>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TicketNavItem]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TicketNavItem);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
