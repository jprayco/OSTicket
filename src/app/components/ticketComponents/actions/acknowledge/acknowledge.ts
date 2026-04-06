import { Component, effect, inject, input, output, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { sign } from 'chart.js/helpers';
import { Select } from '../../../form/select/select';
import { UserService } from '../../../../service/api/user-service';
import { TicketService } from '../../../../service/api/ticket-service';
import { TicketResponseDTO } from '../../../../model/api/TicketResponseDTO ';
import { closeModal } from '../../../../service/util/close-modal.util';

@Component({
  selector: 'app-acknowledge',
  imports: [Select, ReactiveFormsModule],
  templateUrl: './acknowledge.html',
  styleUrl: './acknowledge.scss',
})
export class Acknowledge {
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

  constructor() {
    effect(() => {
      const ticket = this.ticket();
      this.form.patchValue({
        message:
          `Dear ${ticket?.company?.companyName}\n\n` +
          `We're writing to let you know that we have received your support request.\n` +
          `You will be contacted with a solution or an update as soon as possible.\n` +
          `Based on your nature of problem please expect 5 to 6 work days maximum processing time.\n\n` +
          `Thank you for understanding.\n\n` +
          `Ticket number: ${ticket?.ticketCode}\n` +
          `Nature of Problem: ${ticket?.natureOfProblems?.name}\n\n` +
          `If your production server is down, please call +63 917 896 1473 or email us at alerts@beacon-solutions.com\n\n` +
          `Kind regards,\n` +
          `Beacon Solutions`,
      });
    });
  }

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
    this.onLoading.emit(true);
    closeModal('acknowledge');

    this.ticketService.acknowledgeTicket(payload).subscribe({
      next: (res) => {
        console.log(res);
        this.onSuccess.emit('Ticket Acknowledged!');
        this.onLoading.emit(false);
      },
      error: (err) => {
        console.log(err);
        this.onError.emit('Failed to acknowledge ticket. Please try again.');
        this.onLoading.emit(false);
      },
    });
  }
}
