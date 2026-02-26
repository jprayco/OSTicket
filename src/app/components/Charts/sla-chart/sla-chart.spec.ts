import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SlaChart } from './sla-chart';

describe('SlaChart', () => {
  let component: SlaChart;
  let fixture: ComponentFixture<SlaChart>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SlaChart]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SlaChart);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
