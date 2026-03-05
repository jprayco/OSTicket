import { Component } from '@angular/core';
import { Layout } from "../../layout/layout";
import { TicketCards } from "../ticket-cards/ticket-cards";
import { TicketCard } from "../../ticketComponents/ticket-card/ticket-card";
import { SlaChart } from "../../Charts/sla-chart/sla-chart";
import { ConsultantChart } from "../../Charts/consultant-chart/consultant-chart";

@Component({
  selector: 'app-admin-home',
  imports: [Layout, TicketCards, TicketCard, SlaChart, ConsultantChart],
  templateUrl: './admin-home.html',
  styleUrl: './admin-home.scss',
})
export class AdminHome {

}
