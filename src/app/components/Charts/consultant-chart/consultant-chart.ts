import { AsyncPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { ChartData, ChartOptions } from 'chart.js';
import { BaseChartDirective } from 'ng2-charts';
import { ReportService } from '../../../service/api/report-service';
import { map, Observable } from 'rxjs';
import { UserDTO } from '../../../model/api/UserDTO';

interface ConsultantPendingTicketData {
  user: UserDTO;
  pendingCount: number;
}

@Component({
  selector: 'app-consultant-chart',
  imports: [BaseChartDirective, AsyncPipe],
  templateUrl: './consultant-chart.html',
  styleUrl: './consultant-chart.scss',
})
export class ConsultantChart {
  reportService = inject(ReportService);

  barChartData: Observable<ChartData<'bar'>> = this.reportService.getConsultantPendingTickets().pipe(
    map((data: ConsultantPendingTicketData[]) => ({
      labels: data.map((d) => `${d.user.firstName}`),
      datasets: [
        {
          label: 'Pending Tickets',
          data: data.map((d) => d.pendingCount),
          backgroundColor: 'rgba(76, 163, 175, 0.8)',
        }
      ]
    }))
  )

  barChartOptions: ChartOptions<'bar'> = {
    responsive: true,
    plugins: {
      legend: { display: false },
      title: { display: true, text: 'Consultant Pending Tickets' },
    },
  };
}
