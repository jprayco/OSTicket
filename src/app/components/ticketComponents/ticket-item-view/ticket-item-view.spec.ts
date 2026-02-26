import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TicketItemView } from './ticket-item-view';

describe('TicketItemView', () => {
  let component: TicketItemView;
  let fixture: ComponentFixture<TicketItemView>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TicketItemView]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TicketItemView);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
