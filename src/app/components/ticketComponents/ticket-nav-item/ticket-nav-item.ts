import { NgClass } from '@angular/common';
import { Component, input } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-ticket-nav-item',
  imports: [RouterLink, NgClass],
  templateUrl: './ticket-nav-item.html',
  styleUrl: './ticket-nav-item.scss',
})
export class TicketNavItem {
  itemName = input('');
  navLink = input('/');

  constructor(public router: Router) {}
}
