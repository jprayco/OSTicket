import {
  Component,
  computed,
  HostListener,
  inject,
  OnDestroy,
  OnInit,
  signal,
} from '@angular/core';
import { Layout } from '../../components/layout/layout';
import { CalendarDay, Ticket } from './ticket.model';
import { CalendarService } from './calendar.service';
import { TicketService } from '../../service/api/ticket-service';
import { TicketResponseDTO } from '../../model/api/TicketResponseDTO ';
import { ModalButton } from '../../components/modal/modal-button/modal-button';
import { ModalCalendarBtn } from '../../components/modal/modal-calendar-btn/modal-calendar-btn';
import { ModalForm } from '../../components/modal/modal-form/modal-form';
import { TicketList } from '../../components/calendar/ticket-list/ticket-list';
import { closeModal } from '../../service/util/close-modal.util';
import { DatePipe } from '@angular/common';
import { ReportService } from '../../service/api/report-service';
import { HolidayService } from '../../service/api/holiday-service';
import { sign } from 'chart.js/helpers';
import { HolidayDTO } from '../../model/api/HolidayDTO';

const MONTHS = [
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

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

function toDateKey(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
  /* return date.toISOString().slice(0, 10); */
}
@Component({
  selector: 'app-calendar',
  imports: [Layout, ModalButton, ModalCalendarBtn, ModalForm, TicketList],
  providers: [DatePipe],
  templateUrl: './calendar.html',
  styleUrl: './calendar.scss',
})
export class Calendar {
  private holidayService = inject(HolidayService);
  private reportService = inject(ReportService);
  _tickets = signal<TicketResponseDTO[]>([]);
  holidays = signal<HolidayDTO[]>([]);
  selectedTicket = signal<TicketResponseDTO[]>([]);
  selectedDate = signal<any>('');

  readonly weekdays = WEEKDAYS;

  constructor(private datePipe: DatePipe) {}

  ngOnInit(): void {
    this.loadTickets();
    this.loadHoliday();
    console.log(this._tickets);
  }

  readonly tickets = this._tickets.asReadonly();

  readonly ticketMap = computed(() => {
    const map: Record<string, TicketResponseDTO[]> = {};
    for (const t of this._tickets()) {
      const key = toDateKey(new Date(t.sla.dueDate));
      if (!map[key]) map[key] = [];
      map[key].push(t);
    }
    console.log("ticketMap : ", map)
    return map;
  });

  readonly holidayMap = computed(()=>{
    const map: Record<string, HolidayDTO[]> = {};
    for(const h of this.holidays()){
      const key = h.date;
      if(!map[key]) map[key] = [];
      map[key].push(h);
    }
    console.log("holidayMap : ", map);
    return map;
  })

  setSelected(ticket: TicketResponseDTO[], date: string) {
    console.log('selected ticket', ticket);
    this.selectedTicket.set(ticket);
    this.selectedDate.set(this.formatDate(new Date(date)));
  }

  formatDate(date: Date): string {
    return this.datePipe.transform(date, 'MMMM d, y') ?? '';
  }
  // ─── Navigation state ────────────────────────────────────────────────────────
  today = new Date();
  private _currentMonth = signal(new Date(this.today.getFullYear(), this.today.getMonth(), 1));

  readonly currentMonthLabel = computed(() => {
    const d = this._currentMonth();
    return `${MONTHS[d.getMonth()]} ${d.getFullYear()}`;
  });

  // ─── Calendar grid — recomputes on month or ticket changes ───────────────────
  readonly calendarDays = computed<CalendarDay[]>(() => {
    const base = this._currentMonth();
    const y = base.getFullYear();
    const m = base.getMonth();
    const _ticketMap = this.ticketMap();
    const _holidayMap = this.holidayMap()
    const todayKey = toDateKey(this.today);
    console.log('today', todayKey);

    const firstWeekday = new Date(y, m, 1).getDay();
    const daysInMonth = new Date(y, m + 1, 0).getDate();
    const daysInPrev = new Date(y, m, 0).getDate();

    const days: CalendarDay[] = [];

    // Trailing days of previous month
    for (let i = 0; i < firstWeekday; i++) {
      const d = daysInPrev - firstWeekday + 1 + i;
      const date = new Date(y, m - 1, d);
      const key = toDateKey(date);
      days.push({
        date,
        dateKey: key,
        dayNumber: d,
        isCurrentMonth: false,
        isToday: key === todayKey,
        tickets: _ticketMap[key] ?? [],
        holidays: _holidayMap[key] ?? []
      });
    }

    // Current month
    for (let d = 1; d <= daysInMonth; d++) {
      const date = new Date(y, m, d);
      const key = toDateKey(date);
      days.push({
        date,
        dateKey: key,
        dayNumber: d,
        isCurrentMonth: true,
        isToday: key === todayKey,
        tickets: _ticketMap[key] ?? [],
        holidays: _holidayMap[key] ?? []
      });
    }

    // Leading days of next month to fill 42-cell grid
    const remaining = 42 - days.length;
    for (let d = 1; d <= remaining; d++) {
      const date = new Date(y, m + 1, d);
      const key = toDateKey(date);
      days.push({
        date,
        dateKey: key,
        dayNumber: d,
        isCurrentMonth: false,
        isToday: key === todayKey,
        tickets: _ticketMap[key] ?? [],
        holidays: _holidayMap[key] ?? []
      });
    }

    return days;
  });

  readonly visibleGridRange = computed(() => {
    const days = this.calendarDays();
    return {
      start: days[0].date,
      end: days[days.length - 1].date,
      startKey: this.formatDateTime(new Date(days[0].dateKey), 'start'),
      endKey: this.formatDateTime(new Date(days[days.length - 1].dateKey), 'end'),
    };
  });

  // ─── Navigation ──────────────────────────────────────────────────────────────
  prevMonth(): void {
    this._currentMonth.update((d) => new Date(d.getFullYear(), d.getMonth() - 1, 1));
    this.loadTickets();
  }

  nextMonth(): void {
    this._currentMonth.update((d) => new Date(d.getFullYear(), d.getMonth() + 1, 1));
    this.loadTickets();
  }

  goToday(): void {
    this._currentMonth.set(new Date(this.today.getFullYear(), this.today.getMonth(), 1));
    this.loadTickets();
  }

  //----Fetching Tickets-------------------------------------------------------------
  loadTickets(): void {
    this.reportService
      .getPerMonthDueTickets(this.visibleGridRange().startKey, this.visibleGridRange().endKey)
      .subscribe({
        next: (res) => {
          this._tickets.set(res);
          console.log('tickets : ', res);
        },
        error: (err) => {
          console.error(err);
        },
      });
  }

  loadHoliday(): void {
    this.holidayService.getHoliday()
    .subscribe({
      next:(res)=>{
        this.holidays.set(res);
        console.log("holidays : ", res)
      },
      error: (err) =>{
        console.error(err)
      }
    })
  }

  // ─── Template helpers ────────────────────────────────────────────────────────
  visibleTickets(tickets: TicketResponseDTO[]): TicketResponseDTO[] {
    return tickets.slice(0, 2);
  }

  extraCount(tickets: TicketResponseDTO[]): number {
    return Math.max(0, tickets.length - 2);
  }

  trackByDate(_: number, day: CalendarDay): string {
    return day.dateKey;
  }

  trackById(_: number, ticket: TicketResponseDTO): number {
    return ticket.id;
  }

  truncateCode(code: string, max = 12): string {
    return code.length > max ? code.slice(0, max) + '…' : code;
  }

  _closeModal(id: string): void {
    console.log('close', id);
    closeModal(id);
  }

  formatDateTime(date: Date, time: 'start' | 'end'): string {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    const t = time === 'start' ? '00:00:00' : '23:59:59';
    return `${y}-${m}-${d} ${t}`;
  }
}
