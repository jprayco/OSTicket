import { Component, input } from '@angular/core';

@Component({
  selector: 'app-modal-calendar-btn',
  imports: [],
  templateUrl: './modal-calendar-btn.html',
  styleUrl: './modal-calendar-btn.scss',
})
export class ModalCalendarBtn {
  modalId = input('');
}
