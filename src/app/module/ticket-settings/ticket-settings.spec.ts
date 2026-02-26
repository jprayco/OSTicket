import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TicketSettings } from './ticket-settings';

describe('TicketSettings', () => {
  let component: TicketSettings;
  let fixture: ComponentFixture<TicketSettings>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TicketSettings]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TicketSettings);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
