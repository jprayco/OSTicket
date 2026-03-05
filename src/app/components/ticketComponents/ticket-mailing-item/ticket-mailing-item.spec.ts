import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TicketMailingItem } from './ticket-mailing-item';

describe('TicketMailingItem', () => {
  let component: TicketMailingItem;
  let fixture: ComponentFixture<TicketMailingItem>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TicketMailingItem]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TicketMailingItem);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
