import { Component } from '@angular/core';
import { Layout } from '../../components/layout/layout';
import { SlaGrade } from '../../components/Charts/sla-grade/sla-grade';
import { DatePipe } from '@angular/common';
import { Chart } from '../../components/Charts/chart/chart';
import { ChartData, ChartOptions } from 'chart.js';
import { Observable, of } from 'rxjs';
import { SlaOverview } from "../../components/reports/sla-overview/sla-overview";
import { ConsultantPendingTickets } from "../../components/reports/consultant-pending-tickets/consultant-pending-tickets";
import { ConsultantTicketStatus } from "../../components/reports/consultant-ticket-status/consultant-ticket-status";

@Component({
  selector: 'app-reports',
  imports: [Layout, SlaGrade, Chart, SlaOverview, ConsultantPendingTickets, ConsultantTicketStatus],
  templateUrl: './reports.html',
  styleUrl: './reports.scss',
  providers: [DatePipe],
})
export class Reports {
  constructor(private datePipe: DatePipe) {}
  getCurrentDate(): string {
    return this.datePipe.transform(new Date(), 'yyyy') ?? '';
  }

  ChartData: Observable<ChartData<'polarArea'>> = of({
    labels: ['Consultant1', 'Consultant2', 'Consultant3'],
    datasets: [
      {
        label: 'Grade',
        data: [80, 70, 80],
        borderColor: '#2196F3',
        backgroundColor: 'rgba(33, 150, 243, 1)',
        fill: true,
        tension: 0.4,
      },
    ],
  });

  ChartOptions: ChartOptions<'polarArea'> = {
    indexAxis: 'y',
    responsive: true,
    plugins: {
      legend: { display: true },
      title: { display: true, text: 'Consultant Grade' },
    },
    scales: {
      y: { beginAtZero: true, ticks: { stepSize: 1 } },
    },
  };
}
