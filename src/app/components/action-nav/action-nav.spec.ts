import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ActionNav } from './action-nav';

describe('ActionNav', () => {
  let component: ActionNav;
  let fixture: ComponentFixture<ActionNav>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ActionNav]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ActionNav);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
