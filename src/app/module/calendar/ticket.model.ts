import { HolidayDTO } from "../../model/api/HolidayDTO";
import { TicketResponseDTO } from "../../model/api/TicketResponseDTO ";

export type TicketPriority = 'high' | 'medium' | 'low' | 'feature';

export interface Ticket {
  id: string;
  title: string;
  priority: TicketPriority;
  assignee: string;
  dueDate: string; // 'YYYY-MM-DD'
}

export interface CalendarDay {
  date: Date;
  dateKey: string;
  dayNumber: number;
  isCurrentMonth: boolean;
  isToday: boolean;
  tickets: TicketResponseDTO[];
  holidays: HolidayDTO[];
}
