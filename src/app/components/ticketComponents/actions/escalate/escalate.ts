import { Component, inject, input, output, signal } from '@angular/core';
import { UserService } from '../../../../service/api/user-service';
import { Select } from "../../../form/select/select";
import { TicketService } from '../../../../service/api/ticket-service';
import { TicketResponseDTO } from '../../../../model/api/TicketResponseDTO ';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { closeModal } from '../../../../service/util/close-modal.util';

@Component({
  selector: 'app-escalate',
  imports: [Select, ReactiveFormsModule],
  templateUrl: './escalate.html',
  styleUrl: './escalate.scss',
})
export class Escalate {
 userService = inject(UserService);
  ticketService = inject(TicketService);
  consultants = signal<any[]>([]);
  ticket = input.required<TicketResponseDTO | null>();
  private fb = inject(FormBuilder);

  form = this.fb.group({
    assignedUser: ['', Validators.required],
    message: ['', Validators.required],
  });

  onSuccess = output<string>();
  onError = output<string>();
  onLoading = output<boolean>();

  ngOnInit(): void {
    this.loadConsultants();
  }

  loadConsultants(): void {
    this.userService.getConsultants().subscribe({
      next: (res) => {
        this.consultants.set(res);
        console.log(res);
      },
      error: (err) => console.error(err),
    });
  }

  submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    console.log(this.form.getRawValue());
    const raw = this.form.getRawValue();

    const payload = {
      ticketId: this.ticket()?.id,
      userId: raw.assignedUser,
      message: raw.message,
    };

    console.log('payload : ', payload);
    /* this.onLoading.emit(true);
    closeModal('escalate');

    this.ticketService.acknowledgeTicket(payload).subscribe({
      next: (res) => {
        console.log(res);
        this.onSuccess.emit('Ticket Escalated!');
        this.onLoading.emit(false);
      },
      error: (err) => {
        console.log(err);
        this.onError.emit('Failed to escalate ticket. Please try again.');
        this.onLoading.emit(false);
      },
    }); */
  }
}
