import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SlaOverview } from './sla-overview';

describe('SlaOverview', () => {
  let component: SlaOverview;
  let fixture: ComponentFixture<SlaOverview>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SlaOverview]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SlaOverview);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
