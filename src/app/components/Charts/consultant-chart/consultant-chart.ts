import { Component } from '@angular/core';
import { ChartData, ChartOptions } from 'chart.js';
import { BaseChartDirective } from 'ng2-charts';

@Component({
  selector: 'app-consultant-chart',
  imports: [BaseChartDirective],
  templateUrl: './consultant-chart.html',
  styleUrl: './consultant-chart.scss',
})
export class ConsultantChart {
  barChartData: ChartData<'bar'> = {
    labels: ['Consultant 1', 'Consultant 2', 'Consultant 3', 'Consultant 4', 'Consultant 5'],
    datasets: [
      {
        label: 'Tickets',
        data: [1, 5, 2, 3, 2],
        backgroundColor: ['#4CAF50', '#2196F3', '#FF9800', '#F44336', '#9C27B0'],
      },
    ],
  };

  barChartOptions: ChartOptions<'bar'> = {
    responsive: true,
    plugins: {
      legend: { display: false },
      title: { display: true, text: 'Consultant Pending Tickets' },
    },
  };
}
