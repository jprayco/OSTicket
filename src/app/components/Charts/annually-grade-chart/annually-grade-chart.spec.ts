import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AnnuallyGradeChart } from './annually-grade-chart';

describe('AnnuallyGradeChart', () => {
  let component: AnnuallyGradeChart;
  let fixture: ComponentFixture<AnnuallyGradeChart>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AnnuallyGradeChart]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AnnuallyGradeChart);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
