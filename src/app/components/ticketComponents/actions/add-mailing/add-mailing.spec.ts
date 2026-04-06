import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddMailing } from './add-mailing';

describe('AddMailing', () => {
  let component: AddMailing;
  let fixture: ComponentFixture<AddMailing>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddMailing]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddMailing);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
