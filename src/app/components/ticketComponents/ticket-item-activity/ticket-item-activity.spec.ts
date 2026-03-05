import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TicketItemActivity } from './ticket-item-activity';

describe('TicketItemActivity', () => {
  let component: TicketItemActivity;
  let fixture: ComponentFixture<TicketItemActivity>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TicketItemActivity]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TicketItemActivity);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
