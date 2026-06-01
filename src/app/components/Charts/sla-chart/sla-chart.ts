import { Component, inject, OnInit } from '@angular/core';
import { ChartData, ChartOptions } from 'chart.js';
import { BaseChartDirective } from 'ng2-charts';
import { SlaReportService } from '../../../service/api/sla-report-service';
import { AsyncPipe } from '@angular/common';
import { map, Observable } from 'rxjs';

interface SlaMonthData {
  year: number;
  month: number;
  passed: number;
  failed: number;
  total: number;
}

@Component({
  selector: 'app-sla-chart',
  imports: [BaseChartDirective, AsyncPipe],
  templateUrl: './sla-chart.html',
  styleUrl: './sla-chart.scss',
})
export class SlaChart {
  slaService = inject(SlaReportService);

  private monthNames = [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December',
  ];

  barChartData$: Observable<ChartData<'bar'>> = this.slaService.getSLAperMonth().pipe(
    map((data: SlaMonthData[]) => ({
      labels: data.map((d) => `${this.monthNames[d.month - 1]} ${d.year}`),
      datasets: [
        {
          label: 'Passed',
          data: data.map((d) => d.passed),
          backgroundColor: 'rgba(76, 175, 80, 0.8)',
        },
        {
          label: 'Failed',
          data: data.map((d) => d.failed),
          backgroundColor: 'rgba(244, 67, 54, 0.8)',
        },
      ],
    })),
  );

  barChartOptions: ChartOptions<'bar'> = {
    responsive: true,
    plugins: {
      legend: { display: true },
      title: { display: true, text: 'SLA Overview' },
    },
    scales: {
      y: { beginAtZero: true, ticks: { stepSize: 1 } },
    },
  };

}
