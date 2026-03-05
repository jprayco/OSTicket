import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TicketItemInfo } from './ticket-item-info';

describe('TicketItemInfo', () => {
  let component: TicketItemInfo;
  let fixture: ComponentFixture<TicketItemInfo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TicketItemInfo]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TicketItemInfo);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
