import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Escalate } from './escalate';

describe('Escalate', () => {
  let component: Escalate;
  let fixture: ComponentFixture<Escalate>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Escalate]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Escalate);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
