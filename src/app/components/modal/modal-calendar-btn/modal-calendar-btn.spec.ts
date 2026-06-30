import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModalCalendarBtn } from './modal-calendar-btn';

describe('ModalCalendarBtn', () => {
  let component: ModalCalendarBtn;
  let fixture: ComponentFixture<ModalCalendarBtn>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ModalCalendarBtn]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ModalCalendarBtn);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
