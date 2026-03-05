import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TicketItemComment } from './ticket-item-comment';

describe('TicketItemComment', () => {
  let component: TicketItemComment;
  let fixture: ComponentFixture<TicketItemComment>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TicketItemComment]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TicketItemComment);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
