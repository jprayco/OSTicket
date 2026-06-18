import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ConsultantGrade } from './consultant-grade';

describe('ConsultantGrade', () => {
  let component: ConsultantGrade;
  let fixture: ComponentFixture<ConsultantGrade>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ConsultantGrade]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ConsultantGrade);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
