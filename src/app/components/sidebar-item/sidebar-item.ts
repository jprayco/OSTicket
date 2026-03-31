import { NgClass } from '@angular/common';
import { Component, input } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-sidebar-item',
  imports: [RouterLink, NgClass],
  templateUrl: './sidebar-item.html',
  styleUrl: './sidebar-item.scss',
})
export class SidebarItem {
  itemName = input('');
  itemIcon = input('')
  navLink = input('/');
  className = input('/');

    constructor(public router: Router) {}
}
