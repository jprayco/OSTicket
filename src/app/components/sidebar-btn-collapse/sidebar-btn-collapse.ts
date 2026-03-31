import { Component, input } from '@angular/core';

@Component({
  selector: 'app-sidebar-btn-collapse',
  imports: [],
  templateUrl: './sidebar-btn-collapse.html',
  styleUrl: './sidebar-btn-collapse.scss',
})
export class SidebarBtnCollapse {
  id=input('');
  name=input('');
  itemIcon=input('');
}
