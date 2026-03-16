import { Component, input, signal } from '@angular/core';
import { TicketAttachment } from '../ticket-attachment/ticket-attachment';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-create-attachment',
  imports: [TicketAttachment, ReactiveFormsModule],
  templateUrl: './create-attachment.html',
  styleUrl: './create-attachment.scss',
})
export class CreateAttachment {
  form = input.required<FormGroup>();
  name = input.required<string>();
  files = signal<File[]>([]);
  fileError = signal('');

  onFileChange(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (!input.files) return;

    const fileArray = Array.from(input.files);
    const allowedTypes = ['image/png', 'image/jpeg', 'application/pdf'];
    const maxSize = 10 * 1024 * 1024;

    if (fileArray.length > 3) {
      this.fileError.set('You can only upload up to 3 files.');
      this.files.set([]);
      input.value = '';
      return;
    }

    const invalidFiles = fileArray.filter((f) => !allowedTypes.includes(f.type));
    if (invalidFiles.length > 0) {
      this.fileError.set('Only PNG, JPG, and PDF files are allowed.');
      this.files.set([]);
      input.value = '';
      return;
    }

    const oversizedFiles = fileArray.filter((f) => f.size > maxSize);
    if (oversizedFiles.length > 0) {
      this.fileError.set(
        `These files exceed 10MB: ${oversizedFiles.map((f) => f.name).join(', ')}`,
      );
      this.files.set([]);
      input.value = '';
      return;
    }

    this.fileError.set('');
    this.files.set(fileArray);
    this.form().get(this.name())?.setValue(fileArray);
  }
}
