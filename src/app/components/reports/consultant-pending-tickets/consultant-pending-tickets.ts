import { Component, inject, input } from '@angular/core';
import { ReportService } from '../../../service/api/report-service';
import { map, Observable } from 'rxjs';
import { ChartData, ChartOptions } from 'chart.js';
import { UserDTO } from '../../../model/api/UserDTO';
import { Chart } from '../../Charts/chart/chart';
import { currentMonthRange } from '../../../service/util/currentMonthRage.util';

interface ConsultantPendingTicketData {
  consultant: UserDTO;
  pending: number;
}

@Component({
  selector: 'app-consultant-pending-tickets',
  imports: [Chart],
  templateUrl: './consultant-pending-tickets.html',
  styleUrl: './consultant-pending-tickets.scss',
})
export class ConsultantPendingTickets {
  reportService = inject(ReportService);
  chartWidth = input<number>(500);

  cptChartData: Observable<ChartData<'bar'>> = this.reportService
    .getConsultantTicketOverview(currentMonthRange().from, currentMonthRange().to)
    .pipe(
      map((data: ConsultantPendingTicketData[]) => ({
        labels: data.map((d) => `${d.consultant.firstName}`),
        datasets: [
          {
            label: 'Pending Tickets',
            data: data.map((d) => d.pending),
            backgroundColor: 'rgba(76, 163, 175, 0.8)',
          },
        ],
      })),
    );

  cptChartOptions: ChartOptions<'bar'> = {
    responsive: true,
    plugins: {
      legend: { display: false },
      title: { display: true, text: 'Consultant Pending Tickets' },
    },
  };
}
