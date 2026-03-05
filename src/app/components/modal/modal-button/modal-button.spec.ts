import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModalButton } from './modal-button';

describe('ModalButton', () => {
  let component: ModalButton;
  let fixture: ComponentFixture<ModalButton>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ModalButton]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ModalButton);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
