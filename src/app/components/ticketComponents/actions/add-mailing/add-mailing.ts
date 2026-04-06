import { Component, inject, input, output } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Input } from '../../../form/input/input';
import { TicketMailList } from '../../../../service/api/ticket-mail-list';
import { TicketResponseDTO } from '../../../../model/api/TicketResponseDTO ';
import { closeModal } from '../../../../service/util/close-modal.util';

@Component({
  selector: 'app-add-mailing',
  imports: [ReactiveFormsModule, Input],
  templateUrl: './add-mailing.html',
  styleUrl: './add-mailing.scss',
})
export class AddMailing {
  mailListService = inject(TicketMailList);
  ticket = input.required<TicketResponseDTO | null>();
  private fb = inject(FormBuilder);

  form = this.fb.group({
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
  });

  onSuccess = output<string>();
  onError = output<string>();
  onLoading = output<boolean>();

  submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    console.log(this.form.getRawValue());
    const raw = this.form.getRawValue();

    const payload = {
      ticketId: this.ticket()?.id,
      name: raw.name,
      email: raw.email,
      userType: 'EXTERNAL',
    };

    console.log('payload : ', payload);
    this.onLoading.emit(true);
    closeModal('add-mailing');

    this.mailListService.addUserToMailList(payload).subscribe({
      next: (res) => {
        console.log(res);
        this.form.reset();
        this.onSuccess.emit('User Email Added!');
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
