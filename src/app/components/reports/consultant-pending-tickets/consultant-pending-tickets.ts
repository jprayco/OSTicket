import { Component, inject, input } from '@angular/core';
import { ReportService } from '../../../service/api/report-service';
import { map, Observable } from 'rxjs';
import { ChartData, ChartOptions } from 'chart.js';
import { UserDTO } from '../../../model/api/UserDTO';
import { Chart } from "../../Charts/chart/chart";

interface ConsultantPendingTicketData {
  user: UserDTO;
  pendingCount: number;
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
    .getConsultantPendingTickets()
    .pipe(
      map((data: ConsultantPendingTicketData[]) => ({
        labels: data.map((d) => `${d.user.firstName}`),
        datasets: [
          {
            label: 'Pending Tickets',
            data: data.map((d) => d.pendingCount),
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
