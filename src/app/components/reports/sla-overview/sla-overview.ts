import { Component, inject, input } from '@angular/core';
import { ReportService } from '../../../service/api/report-service';
import { map, Observable } from 'rxjs';
import { ChartData, ChartOptions } from 'chart.js';
import { Chart } from "../../Charts/chart/chart";

interface SlaMonthData {
  year: number;
  month: number;
  passed: number;
  failed: number;
  total: number;
}

@Component({
  selector: 'app-sla-overview',
  imports: [Chart],
  templateUrl: './sla-overview.html',
  styleUrl: './sla-overview.scss',
})
export class SlaOverview {
  slaService = inject(ReportService);
  chartWidth = input<number>(500);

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

  slaOverViewChartData: Observable<ChartData<'line'>> = this.slaService.getSLAperMonth().pipe(
    map((data: SlaMonthData[]) => {
      const currentYear = new Date().getFullYear();

      const fullYear: SlaMonthData[] = this.monthNames.map((_, i) => ({
        year: currentYear,
        month: i + 1,
        passed: 0,
        failed: 0,
        total: 0,
      }));

      data.forEach((d) => {
        fullYear[d.month - 1] = d;
      });

      return {
        labels: this.monthNames.map((name) => `${name} ${currentYear}`),
        datasets: [
          {
            label: 'Passed',
            data: fullYear.map((d) => d.passed),
            borderColor: 'rgba(76, 175, 80, 1)',
            backgroundColor: 'rgba(63, 241, 90, 0.2)',
            fill: true,
            tension: 0.4,
          },
          {
            label: 'Failed',
            data: fullYear.map((d) => d.failed),
            borderColor: 'rgba(244, 67, 54, 1)',
            backgroundColor: 'rgba(239, 88, 61, 0.2)',
            fill: true,
            tension: 0.4,
          },
        ],
      };
    }),
  );

  slaOverViewChartOptions: ChartOptions<'line'> = {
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
