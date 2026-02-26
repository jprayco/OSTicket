import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ConsultantChart } from './consultant-chart';

describe('ConsultantChart', () => {
  let component: ConsultantChart;
  let fixture: ComponentFixture<ConsultantChart>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ConsultantChart]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ConsultantChart);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
