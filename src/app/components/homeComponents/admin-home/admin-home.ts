import { Component } from '@angular/core';
import { Layout } from "../../layout/layout";
import { TicketCards } from "../ticket-cards/ticket-cards";

@Component({
  selector: 'app-admin-home',
  imports: [Layout, TicketCards],
  templateUrl: './admin-home.html',
  styleUrl: './admin-home.scss',
})
export class AdminHome {

}
