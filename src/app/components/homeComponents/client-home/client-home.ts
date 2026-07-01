import { Component } from '@angular/core';
import { Layout } from "../../layout/layout";
import { TicketCards } from "../ticket-cards/ticket-cards";

@Component({
  selector: 'app-client-home',
  imports: [Layout, TicketCards],
  templateUrl: './client-home.html',
  styleUrl: './client-home.scss',
})
export class ClientHome {

}
