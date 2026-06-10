import { Component } from '@angular/core';
import { Layout } from "../../components/layout/layout";
import { ConsultantChart } from "../../components/Charts/consultant-chart/consultant-chart";
import { SlaChart } from "../../components/Charts/sla-chart/sla-chart";
import { SlaGrade } from "../../components/Charts/sla-grade/sla-grade";
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-reports',
  imports: [Layout, ConsultantChart, SlaChart, SlaGrade],
  templateUrl: './reports.html',
  styleUrl: './reports.scss',
  providers:[DatePipe]
})
export class Reports {
  constructor(private datePipe: DatePipe){}
  getCurrentDate(): string {
    return this.datePipe.transform(new Date(), 'MMMM yyyy') ?? '';
  }
}
