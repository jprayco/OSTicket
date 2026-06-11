import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MonthlyGradeChart } from './monthly-grade-chart';

describe('MonthlyGradeChart', () => {
  let component: MonthlyGradeChart;
  let fixture: ComponentFixture<MonthlyGradeChart>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MonthlyGradeChart]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MonthlyGradeChart);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
