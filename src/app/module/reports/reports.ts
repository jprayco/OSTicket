import { Component, inject, signal } from '@angular/core';
import { Layout } from '../../components/layout/layout';
import { SlaGrade } from '../../components/Charts/sla-grade/sla-grade';
import { DatePipe, DecimalPipe } from '@angular/common';
import { Chart } from '../../components/Charts/chart/chart';
import { ChartData, ChartOptions } from 'chart.js';
import { Observable, of } from 'rxjs';
import { SlaOverview } from '../../components/reports/sla-overview/sla-overview';
import { ConsultantPendingTickets } from '../../components/reports/consultant-pending-tickets/consultant-pending-tickets';
import { ConsultantTicketStatus } from '../../components/reports/consultant-ticket-status/consultant-ticket-status';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { currentMonthRange } from '../../service/util/currentMonthRage.util';
import { ReportService } from '../../service/api/report-service';
import { ConsultantTicketSLAOverviewDTO } from '../../model/api/ConsultantTicketSLAOverviewDTO';
import { formatDate } from '../../service/util/formatDate.util';
import { ConsultantGrade } from '../../components/reports/consultant-grade/consultant-grade';
import { SlaGradeDTO } from '../../model/api/SLAGradeDTO';

@Component({
  selector: 'app-reports',
  imports: [
    Layout,
    SlaGrade,
    Chart,
    SlaOverview,
    ConsultantPendingTickets,
    ConsultantTicketStatus,
    ReactiveFormsModule,
    ConsultantGrade,
    DecimalPipe,
  ],
  templateUrl: './reports.html',
  styleUrl: './reports.scss',
  providers: [DatePipe],
})
export class Reports {
  constructor(private datePipe: DatePipe) {}
  currentDateFrom = currentMonthRange().from;
  currentDateTo = currentMonthRange().to;
  getCurrentDate(): string {
    return this.datePipe.transform(new Date(), 'yyyy') ?? '';
  }
  protected readonly Math = Math;
  private fb = inject(FormBuilder);
  reportService = inject(ReportService);

  consultantTicketOverview = signal<ConsultantTicketSLAOverviewDTO[]>([]);
  SLAGrade = signal<Partial<SlaGradeDTO>>({});

  ngOnInit(): void {
    console.log(this.currentDateFrom);
    this.form.patchValue({
      from: this.datePipe.transform(this.currentDateFrom, 'yyyy-MM-dd'),
      to: this.datePipe.transform(this.currentDateTo, 'yyyy-MM-dd'),
    });
    this.loadCTO(this.currentDateFrom, this.currentDateTo);
    this.loadSLAGrade();
  }

  form = this.fb.group({
    from: ['', Validators.required],
    to: ['', Validators.required],
  });

  onChange() {
    console.log(this.form.getRawValue());
    const raw = this.form.getRawValue();
    if (!raw.from || !raw.to) return;

    const from = formatDate(raw.from);
    const to = formatDate(raw.to, true);

    console.log({ from, to });

    this.loadCTO(from, to);
  }

  loadCTO(from: string, to: string): void {
    this.reportService.getConsultantTicketOverview(from, to).subscribe({
      next: (res) => {
        this.consultantTicketOverview.set(res);
        console.log('CTO', res);
      },
      error: (err) => {
        console.error(err);
      },
    });
  }

  loadSLAGrade(): void {
    this.reportService.getSLAGrade().subscribe({
      next: (res) => {
        this.SLAGrade.set(res);
        console.log('SLA Grade', res);
      },
      error: (err) => {
        console.error(err);
      },
    });
  }

  gradeDiffMeta(grade: number | undefined): { icon: string; colorClass: string; label: string } {
    const isHigher = (grade ?? 0) > 0;
    return {
      icon: isHigher ? 'bi-arrow-up' : 'bi-arrow-down',
      colorClass: isHigher ? 'text-success' : 'text-danger',
      label: isHigher ? 'higher' : 'lower',
    };
  }
}
