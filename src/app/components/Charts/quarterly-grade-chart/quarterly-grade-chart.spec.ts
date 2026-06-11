import { ComponentFixture, TestBed } from '@angular/core/testing';

import { QuarterlyGradeChart } from './quarterly-grade-chart';

describe('QuarterlyGradeChart', () => {
  let component: QuarterlyGradeChart;
  let fixture: ComponentFixture<QuarterlyGradeChart>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [QuarterlyGradeChart]
    })
    .compileComponents();

    fixture = TestBed.createComponent(QuarterlyGradeChart);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
