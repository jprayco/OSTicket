import { Component } from '@angular/core';
import { Layout } from "../../components/layout/layout";
import { ConsultantChart } from "../../components/Charts/consultant-chart/consultant-chart";
import { SlaChart } from "../../components/Charts/sla-chart/sla-chart";

@Component({
  selector: 'app-reports',
  imports: [Layout, ConsultantChart, SlaChart],
  templateUrl: './reports.html',
  styleUrl: './reports.scss',
})
export class Reports {

}
