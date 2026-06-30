import { Injectable, signal, computed } from '@angular/core';
import { Ticket } from './ticket.model';

function daysFromNow(n: number): string {
  const d = new Date();
  d.setDate(d.getDate() + n);
  console.log("getDate",d.toISOString())
  return d.toISOString().slice(0, 10);
}

const SAMPLE_TICKETS: Ticket[] = [
  { id: 'TKT-101', title: 'Fix login redirect bug',     priority: 'high',    assignee: 'Ana L.',   dueDate: daysFromNow(-2) },
  { id: 'TKT-102', title: 'Update API rate limits',     priority: 'medium',  assignee: 'Ben R.',   dueDate: daysFromNow(1)  },
  { id: 'TKT-103', title: 'Design new dashboard',       priority: 'feature', assignee: 'Cara M.',  dueDate: daysFromNow(3)  },
  { id: 'TKT-104', title: 'Database migration script',  priority: 'high',    assignee: 'Dan K.',   dueDate: daysFromNow(3)  },
  { id: 'TKT-104', title: 'Database migration script2',  priority: 'medium',    assignee: 'Dan K.',   dueDate: daysFromNow(3)  },
  { id: 'TKT-104', title: 'Database migration script3',  priority: 'feature',    assignee: 'Dan K.',   dueDate: daysFromNow(3)  },
  { id: 'TKT-105', title: 'Add dark mode toggle',       priority: 'low',     assignee: 'Eve S.',   dueDate: daysFromNow(5)  },
  { id: 'TKT-106', title: 'Performance profiling',      priority: 'medium',  assignee: 'Frank T.', dueDate: daysFromNow(7)  },
  { id: 'TKT-107', title: 'Mobile responsive nav',      priority: 'feature', assignee: 'Grace Y.', dueDate: daysFromNow(7)  },
  { id: 'TKT-108', title: 'Security audit fixes',       priority: 'high',    assignee: 'Hiro N.',  dueDate: daysFromNow(10) },
  { id: 'TKT-109', title: 'Email notification flow',    priority: 'medium',  assignee: 'Isla P.',  dueDate: daysFromNow(12) },
  { id: 'TKT-110', title: 'Unit test coverage',         priority: 'low',     assignee: 'Jay W.',   dueDate: daysFromNow(14) },
  { id: 'TKT-111', title: 'CSV export feature',         priority: 'feature', assignee: 'Kim B.',   dueDate: daysFromNow(14) },
  { id: 'TKT-112', title: 'Webhook integration',        priority: 'medium',  assignee: 'Leo C.',   dueDate: daysFromNow(18) },
  { id: 'TKT-113', title: 'Onboarding flow UI',         priority: 'feature', assignee: 'Mia D.',   dueDate: daysFromNow(20) },
  { id: 'TKT-114', title: 'Cache invalidation fix',     priority: 'high',    assignee: 'Ned F.',   dueDate: daysFromNow(0)  },
];

@Injectable({ providedIn: 'root' })
export class CalendarService {
  private _tickets = signal<Ticket[]>(SAMPLE_TICKETS);

  /** Read-only signal consumed by components */
  readonly tickets = this._tickets.asReadonly();

  /** Derived map: dateKey → Ticket[] — recomputes only when tickets change */
  readonly ticketMap = computed(() => {
    const map: Record<string, Ticket[]> = {};
    for (const t of this._tickets()) {
      if (!map[t.dueDate]) map[t.dueDate] = [];
      map[t.dueDate].push(t);
    }
    return map;
  });

  addTicket(ticket: Ticket): void {
    this._tickets.update((list) => [...list, ticket]);
  }

  removeTicket(id: string): void {
    this._tickets.update((list) => list.filter((t) => t.id !== id));
  }
}
