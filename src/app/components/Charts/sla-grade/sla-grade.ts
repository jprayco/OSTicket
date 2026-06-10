import { Component, inject } from '@angular/core';
import { ChartData, ChartOptions } from 'chart.js';
import { map, Observable } from 'rxjs';
import { ReportService } from '../../../service/api/report-service';
import { UserDTO } from '../../../model/api/UserDTO';
import { BaseChartDirective } from 'ng2-charts';
import { AsyncPipe } from '@angular/common';

interface ConsultantPendingTicketData {
  user: UserDTO;
  pendingCount: number;
}

@Component({
  selector: 'app-sla-grade',
  imports: [BaseChartDirective, AsyncPipe],
  templateUrl: './sla-grade.html',
  styleUrl: './sla-grade.scss',
})
export class SlaGrade {
    reportService = inject(ReportService);
  barChartData: Observable<ChartData<'pie'>> = this.reportService
    .getConsultantPendingTickets()
    .pipe(
      map((data: ConsultantPendingTicketData[]) => ({
        labels: data.map((d) => `${d.user.firstName}`),
        datasets: [
          {
            label: 'Pending Tickets',
            data: data.map((d) => d.pendingCount),
            backgroundColor: 'rgba(76, 175, 99, 0.8)',
          },
        ],
      })),
    );

  barChartOptions: ChartOptions<'pie'> = {
    responsive: true,
    plugins: {
      legend: { display: false },
      title: { display: true, text: 'SLA Grade' },
    },
  };
}
