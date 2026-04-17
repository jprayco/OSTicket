import { Component, inject, output } from '@angular/core';
import { TicketForm } from '../../ticket-form/ticket-form';
import { FormBuilder, Validators } from '@angular/forms';
import { TicketService } from '../../../../service/api/ticket-service';
import { closeModal } from '../../../../service/util/close-modal.util';

@Component({
  selector: 'app-create-ticket',
  imports: [TicketForm],
  templateUrl: './create-ticket.html',
  styleUrl: './create-ticket.scss',
})
export class CreateTicket {
  private fb = inject(FormBuilder);
  ticketService = inject(TicketService);
  isSubmitting = false;

  form = this.fb.group({
    company: ['', Validators.required],
    category: ['', Validators.required],
    natureOfProblems: ['', Validators.required],
    classification: ['', Validators.required],
    title: ['', Validators.required],
    description: ['', Validators.required],
    files: [[] as File[]],
  });

  onSuccess = output<string>();
  onError = output<string>();
  onLoading = output<boolean>();

  onSubmit() {
    if (this.isSubmitting) return; // block second call
    this.isSubmitting = true;
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    console.log(this.form.getRawValue());
    const raw = this.form.getRawValue();

    const payload = {
      company: { id: raw.company },
      category: { id: raw.category },
      natureOfProblems: { id: raw.natureOfProblems },
      classification: { id: raw.classification },
      title: raw.title,
      description: raw.description,
    };

    console.log('payload : ', payload);

    const formData = new FormData();
    formData.append(
      'ticket',
      new Blob([JSON.stringify(payload)], { type: 'application/json' }),
      'ticket',
    );
    (raw.files as File[]).forEach((file) => formData.append('files', file));
    this.onLoading.emit(true);
    closeModal('create-ticket');

    this.ticketService.createTicket(formData).subscribe({
      next: (res) => {
        console.log(res);
        this.isSubmitting = false;
        this.form.reset();
        this.onSuccess.emit('Ticket Created');
        this.onLoading.emit(false);
      },
      error: (err) => {
        console.log(err);
        this.onError.emit('Failed to create ticket. Please try again.');
        this.onLoading.emit(false);
      },
    });
  }
}
