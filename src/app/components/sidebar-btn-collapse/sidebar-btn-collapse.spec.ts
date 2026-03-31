import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SidebarBtnCollapse } from './sidebar-btn-collapse';

describe('SidebarBtnCollapse', () => {
  let component: SidebarBtnCollapse;
  let fixture: ComponentFixture<SidebarBtnCollapse>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SidebarBtnCollapse]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SidebarBtnCollapse);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
