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
}
@Component({
  selector: 'app-calendar',
  imports: [Layout],
  templateUrl: './calendar.html',
  styleUrl: './calendar.scss',
})
export class Calendar {
  private calendarService = inject(CalendarService);

  readonly weekdays = WEEKDAYS;

  // ─── Navigation state ────────────────────────────────────────────────────────
  private today = new Date();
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
    const ticketMap = this.calendarService.ticketMap();
    const todayKey = toDateKey(this.today);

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
        tickets: ticketMap[key] ?? [],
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
        tickets: ticketMap[key] ?? [],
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
        tickets: ticketMap[key] ?? [],
      });
    }

    return days;
  });

  // ─── Tooltip ─────────────────────────────────────────────────────────────────
  readonly tooltip = signal<{ ticket: Ticket; x: number; y: number } | null>(null);

  showTooltip(event: MouseEvent, ticket: Ticket): void {
    this.tooltip.set({
      ticket,
      x: Math.min(event.clientX + 14, window.innerWidth - 240),
      y: Math.min(event.clientY + 14, window.innerHeight - 140),
    });
  }

  hideTooltip(): void {
    this.tooltip.set(null);
  }

  @HostListener('document:scroll')
  onScroll(): void {
    this.hideTooltip();
  }

  // ─── Navigation ──────────────────────────────────────────────────────────────
  prevMonth(): void {
    this._currentMonth.update((d) => new Date(d.getFullYear(), d.getMonth() - 1, 1));
  }

  nextMonth(): void {
    this._currentMonth.update((d) => new Date(d.getFullYear(), d.getMonth() + 1, 1));
  }

  goToday(): void {
    this._currentMonth.set(new Date(this.today.getFullYear(), this.today.getMonth(), 1));
  }

  // ─── Template helpers ────────────────────────────────────────────────────────
  visibleTickets(tickets: Ticket[]): Ticket[] {
    return tickets.slice(0, 2);
  }

  extraCount(tickets: Ticket[]): number {
    return Math.max(0, tickets.length - 2);
  }

  trackByDate(_: number, day: CalendarDay): string {
    return day.dateKey;
  }

  trackById(_: number, ticket: Ticket): string {
    return ticket.id;
  }
}
