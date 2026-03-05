import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateAttachment } from './create-attachment';

describe('CreateAttachment', () => {
  let component: CreateAttachment;
  let fixture: ComponentFixture<CreateAttachment>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateAttachment]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreateAttachment);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
