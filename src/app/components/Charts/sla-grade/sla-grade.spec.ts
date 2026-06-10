import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SlaGrade } from './sla-grade';

describe('SlaGrade', () => {
  let component: SlaGrade;
  let fixture: ComponentFixture<SlaGrade>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SlaGrade]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SlaGrade);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
