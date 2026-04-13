import { HttpClient } from '@angular/common/http';
import { Component, ElementRef, inject, input, output, signal, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ClientService } from '../../../service/api/client-service';
import { CommonModule } from '@angular/common';
import { Input } from '../../form/input/input';
import { Alert } from '../../alert/alert';
import { closeModal } from '../../../service/util/close-modal.util';
declare var bootstrap: any;

@Component({
  selector: 'app-client-form',
  imports: [ReactiveFormsModule, CommonModule, Input],
  templateUrl: './client-form.html',
  styleUrl: './client-form.scss',
})
export class ClientForm {
  private fb = inject(FormBuilder);
  clientService = inject(ClientService);

  onSuccess = output<string>();
  onError = output<string>();
  onLoading = output<boolean>();

  form = this.fb.group({
    companyCode: ['', [Validators.required, Validators.minLength(3)]],
    companyName: ['', Validators.required],
    contractStart: ['', Validators.required],
    contractEnd: ['', Validators.required],
  });

  onSubmit() {
    if (this.form.invalid) {
      console.log('fields are required');
      this.form.markAllAsTouched();
      return;
    }
    this.onLoading.emit(true);
    closeModal('add-client');
    this.clientService.createClient(this.form.value).subscribe({
      next: (res) => {
        this.form.reset();
        this.onSuccess.emit('Ticket Created');
        this.onLoading.emit(false);
      },
      error: (err) => {
        this.onError.emit('Failed to create ticket. Please try again.');
        this.onLoading.emit(false);
      },
    });
  }
}
