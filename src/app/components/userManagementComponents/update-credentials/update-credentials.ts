import { Component, inject, input, output, signal } from '@angular/core';
import { Input } from '../../form/input/input';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { passwordMatchValidator } from '../../../service/util/password-match-validator';
import { CommonModule } from '@angular/common';
import { UserService } from '../../../service/api/user-service';
import { closeModal } from '../../../service/util/close-modal.util';

@Component({
  selector: 'app-update-credentials',
  imports: [Input, ReactiveFormsModule, CommonModule],
  templateUrl: './update-credentials.html',
  styleUrl: './update-credentials.scss',
})
export class UpdateCredentials {
  private fb = inject(FormBuilder);
  userService = inject(UserService);
  id = input('');
  email = input('');

  isloading = signal(false);
  onSuccess = output<string>();
  onError = output<string>();

  form = this.fb.group({
    password: ['', [Validators.required, Validators.minLength(8)]],
    repass: ['', [Validators.required, passwordMatchValidator('password')]],
  });

  onSubmit() {
    console.log('userId:', this.id());
    if (this.form.invalid) {
      console.log('fields are required');
      this.form.markAllAsTouched();
      return;
    }

    const payload = {
      userId: this.id(),
      newPassword: this.form.value.password,
      temporary: true,
    };

    console.log(this.form.value);
    console.log(payload);

    this.userService.updatePassword(payload).subscribe({
      next: (res) => {
        console.log('updated!', res);
        this.form.reset();
        this.onSuccess.emit('Credential Updated!');
        closeModal('update-cred');
      },
      error: (err) => console.error(err),
    });
  }

  sendResetEmailLink() {
    const payload = {
      email: this.email(),
    };

    this.isloading.set(true)
    this.userService.sendResetEmailLink(payload).subscribe({
      next: (res) => {
        this.isloading.set(false)
        this.onSuccess.emit(res.message);
        closeModal('update-cred');
      },
      error: (err) => {
        console.error(err);
      },
    });
  }
}
