import { Component, inject, OnInit } from '@angular/core';
import { ChartData, ChartOptions } from 'chart.js';
import { BaseChartDirective } from 'ng2-charts';
import { ReportService } from '../../../service/api/report-service';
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
  slaService = inject(ReportService);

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

  barChartData$: Observable<ChartData<'line'>> = this.slaService.getSLAperMonth().pipe(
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

      // Gradient factory — call once per dataset
      const createGradient = (
        ctx: CanvasRenderingContext2D,
        colorTop: string,
        colorBottom: string,
      ) => {
        const gradient = ctx.createLinearGradient(0, 0, 0, 400);
        gradient.addColorStop(0, colorTop);
        gradient.addColorStop(1, colorBottom);
        return gradient;
      };

      return {
        labels: this.monthNames.map((name) => `${name} ${currentYear}`),
        datasets: [
          {
            label: 'Passed',
            data: fullYear.map((d) => d.passed),
            borderColor: 'rgba(76, 175, 80, 1)',
            backgroundColor: (context: any) => {
              const chart = context.chart;
              const { ctx, chartArea } = chart;
              if (!chartArea) return 'transparent';
              return createGradient(ctx, 'rgba(76, 175, 80, 0.5)', 'rgba(76, 175, 80, 0)');
            },
            fill: true,
            tension: 0.4,
          },
          {
            label: 'Failed',
            data: fullYear.map((d) => d.failed),
            borderColor: 'rgba(244, 67, 54, 1)',
            backgroundColor: (context: any) => {
              const chart = context.chart;
              const { ctx, chartArea } = chart;
              if (!chartArea) return 'transparent';
              return createGradient(ctx, 'rgba(244, 67, 54, 0.5)', 'rgba(244, 67, 54, 0)');
            },
            fill: true,
            tension: 0.4,
          },
        ],
      };
    }),
  );

  barChartOptions: ChartOptions<'line'> = {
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
