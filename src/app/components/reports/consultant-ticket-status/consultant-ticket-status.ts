import { Component, input } from '@angular/core';
import { ChartData, ChartOptions } from 'chart.js';
import { Observable, of } from 'rxjs';
import { Chart } from '../../Charts/chart/chart';

@Component({
  selector: 'app-consultant-ticket-status',
  imports: [Chart],
  templateUrl: './consultant-ticket-status.html',
  styleUrl: './consultant-ticket-status.scss',
})
export class ConsultantTicketStatus {
  chartWidth = input<number>(500);

  ChartData: Observable<ChartData<'line'>> = of({
    labels: ['Consultant1', 'Consultant2', 'Consultant3'],
    datasets: [
      {
        label: 'Pending',
        data: [3, 2, 4],
        borderColor: '#14d762',
        backgroundColor: 'rgba(76, 163, 175, 0.8)',
        fill: true,
        tension: 0.4,
      },
      {
        label: 'Passed',
        data: [3, 2, 4],
        borderColor: '#14d762',
        backgroundColor: 'rgb(86, 203, 138)',
        fill: true,
        tension: 0.4,
      },
      {
        label: 'Failed ',
        data: [1, 2, 1],
        borderColor: '#f32121',
        backgroundColor: 'rgb(255, 104, 114)',
        fill: true,
        tension: 0.4,
      },
      {
        label: 'Closed ',
        data: [4, 2, 3],
        borderColor: '#2196F3',
        backgroundColor: 'rgb(88, 180, 255)',
        fill: true,
        tension: 0.4,
      },
      {
        label: 'Resolved',
        data: [2, 3, 1],
        borderColor: '#f3c221',
        backgroundColor: 'rgb(255, 197, 116)',
        fill: true,
        tension: 0.4,
      },
    ],
  });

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
