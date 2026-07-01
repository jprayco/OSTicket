import { Component } from '@angular/core';
import { Layout } from '../../layout/layout';
import { TicketCards } from '../ticket-cards/ticket-cards';

@Component({
  selector: 'app-consultant-home',
  imports: [Layout, TicketCards],
  templateUrl: './consultant-home.html',
  styleUrl: './consultant-home.scss',
})
export class ConsultantHome {

}
