import { AsyncPipe } from '@angular/common';
import { Component, input } from '@angular/core';
import { ChartData, ChartOptions } from 'chart.js';
import { BaseChartDirective } from 'ng2-charts';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-chart',
  imports: [AsyncPipe, BaseChartDirective],
  templateUrl: './chart.html',
  styleUrl: './chart.scss',
})
export class Chart {
  chartData$ = input<Observable<ChartData>>();
  chartOptions = input<ChartOptions>({});
  chartType = input<'bar' | 'line' | 'pie' | 'doughnut' | 'radar' | 'polarArea'>('bar');
  chartWidth = input<number>(600);
}
