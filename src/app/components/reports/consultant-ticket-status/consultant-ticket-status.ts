import { Component, computed, inject, input } from '@angular/core';
import { ChartData, ChartOptions } from 'chart.js';
import { combineLatest, filter, map, Observable, of, switchMap } from 'rxjs';
import { Chart } from '../../Charts/chart/chart';
import { ReportService } from '../../../service/api/report-service';
import { ConsultantTicketSLAOverviewDTO } from '../../../model/api/ConsultantTicketSLAOverviewDTO';
import { currentMonthRange } from '../../../service/util/currentMonthRage.util';
import { toObservable } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-consultant-ticket-status',
  imports: [Chart],
  templateUrl: './consultant-ticket-status.html',
  styleUrl: './consultant-ticket-status.scss',
})
export class ConsultantTicketStatus {
  chartWidth = input<number>(500);
  ticketOverview = input<ConsultantTicketSLAOverviewDTO[]>([]);

  chartData = computed<ChartData<'line'>>(() => {
    const data = this.ticketOverview();
    return {
      labels: data.map((d) => `${d.consultant.firstName}`),
      datasets: [
        {
          label: 'Pending',
          data: data.map((d) => d.pending),
          borderColor: '#14d762',
          backgroundColor: 'rgba(76, 163, 175, 0.8)',
          fill: true,
          tension: 0.4,
        },
        {
          label: 'Passed',
          data: data.map((d) => d.passed),
          borderColor: '#14d762',
          backgroundColor: 'rgb(86, 203, 138)',
          fill: true,
          tension: 0.4,
        },
        {
          label: 'Failed',
          data: data.map((d) => d.failed),
          borderColor: '#f32121',
          backgroundColor: 'rgb(255, 104, 114)',
          fill: true,
          tension: 0.4,
        },
        {
          label: 'Closed',
          data: data.map((d) => d.closed),
          borderColor: '#2196F3',
          backgroundColor: 'rgb(88, 180, 255)',
          fill: true,
          tension: 0.4,
        },
        {
          label: 'Resolved',
          data: data.map((d) => d.resolved),
          borderColor: '#f3c221',
          backgroundColor: 'rgb(255, 197, 116)',
          fill: true,
          tension: 0.4,
        },
      ],
    };
  });

  ChartData$: Observable<ChartData<'line'>> = toObservable(this.chartData);

  ChartOptions: ChartOptions<'line'> = {
    responsive: true,
    plugins: {
      legend: { display: true },
      title: { display: true, text: 'Consultant tickets' },
    },
    scales: {
      y: { beginAtZero: true, ticks: { stepSize: 1 } },
    },
  };
}
