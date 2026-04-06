import { Component, inject, input, output, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Select } from '../../../form/select/select';
import { CreateAttachment } from '../../create-attachment/create-attachment';
import { CommentService } from '../../../../service/api/comment-service';
import { TicketResponseDTO } from '../../../../model/api/TicketResponseDTO ';
import { closeModal } from '../../../../service/util/close-modal.util';

@Component({
  selector: 'app-create-comment',
  imports: [Select, CreateAttachment, ReactiveFormsModule],
  templateUrl: './create-comment.html',
  styleUrl: './create-comment.scss',
})
export class CreateComment {
  commentService = inject(CommentService);
  commentNotes = signal<any[]>([]);
  ticket = input.required<TicketResponseDTO | null>();
  private fb = inject(FormBuilder);

  form = this.fb.group({
    comment: ['', Validators.required],
    commentNote: ['', Validators.required],
    commentType: ['', Validators.required],
    files: [[] as File[]],
  });

  onSuccess = output<string>();
  onError = output<string>();
  onLoading = output<boolean>();

  ngOnInit(): void {
    this.loadCommentNotes();
  }

  loadCommentNotes(): void {
    this.commentService.getCommentNotes().subscribe({
      next: (res) => {
        this.commentNotes.set(res);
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
      comment: raw.comment,
      commentNote: raw.commentNote,
      commentType: raw.commentType,
    };

    const formData = new FormData();
    formData.append(
      'comment',
      new Blob([JSON.stringify(payload)], { type: 'application/json' }),
      'comment',
    );
    (raw.files as File[]).forEach((file) => formData.append('files', file));

    console.log(formData);
    this.onLoading.emit(true);
    closeModal('add-comment');

    this.commentService.createComment(formData).subscribe({
      next: (res) => {
        this.form.reset();
        this.onSuccess.emit('Comment Posted!');
        this.onLoading.emit(false);
      },
      error: (err) => {
        this.onError.emit('Failed to add comment. Please try again.');
        this.onLoading.emit(false);
      },
    });
  }
}
