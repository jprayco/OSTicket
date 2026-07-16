import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UpdateCredentials } from './update-credentials';

describe('UpdateCredentials', () => {
  let component: UpdateCredentials;
  let fixture: ComponentFixture<UpdateCredentials>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UpdateCredentials]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UpdateCredentials);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
