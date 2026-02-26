import { Component } from '@angular/core';
import { ChartData, ChartOptions } from 'chart.js';
import { BaseChartDirective } from 'ng2-charts';

@Component({
  selector: 'app-sla-chart',
  imports: [BaseChartDirective],
  templateUrl: './sla-chart.html',
  styleUrl: './sla-chart.scss',
})
export class SlaChart {
  blineChartData: ChartData<'line'> = {
    labels: ['January', 'February', 'March', 'April', 'May'],
    datasets: [
      {
        label: 'Tickets',
        data: [80, 70, 80, 90, 95],
        borderColor: '#2196F3',
        backgroundColor: 'rgba(33, 150, 243, 0.2)',
        fill: true,
        tension: 0.4  // 👈 makes the line curved, set 0 for straight
      }
    ]
  };

  lineChartOptions: ChartOptions<'line'> = {
    responsive: true,
    plugins: {
      legend: { display: false },
      title: { display: true, text: 'SLA' }
    }
  };
}
