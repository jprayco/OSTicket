import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HelpDeskHome } from './help-desk-home';

describe('HelpDeskHome', () => {
  let component: HelpDeskHome;
  let fixture: ComponentFixture<HelpDeskHome>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HelpDeskHome]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HelpDeskHome);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
