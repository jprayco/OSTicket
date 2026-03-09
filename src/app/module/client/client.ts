import { Component, inject, input, signal } from '@angular/core';
import { Layout } from '../../components/layout/layout';
import { ActionNav } from '../../components/action-nav/action-nav';
import { ClientService } from '../../service/api/client-service';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Alert } from '../../components/alert/alert';
import { closeModal } from '../../service/util/close-modal.util';
import { fetchData } from '../../service/util/fetch-data.util';
{
}

@Component({
  selector: 'app-client',
  imports: [Layout, ActionNav, ReactiveFormsModule, CommonModule, Alert],
  templateUrl: './client.html',
  styleUrl: './client.scss',
})
export class Client {
  private fb = inject(FormBuilder);
  clientService = inject(ClientService);
  clients = signal<any[]>([]);

  successMessage = signal('');
  errorMessage = signal('');

  form = this.fb.group({
    companyCode: ['', [Validators.required, Validators.minLength(3)]],
    companyName: ['', Validators.required],
    contractStart: ['', Validators.required],
    contractEnd: ['', Validators.required],
  });

  ngOnInit(): void {
    fetchData(this.clientService.getClients(), this.clients);
  }

  onSubmit() {
    if (this.form.invalid) {
      console.log('fields are required');
      this.form.markAllAsTouched();
      return;
    }

    this.clientService.createClient(this.form.value).subscribe({
      next: (res) => {
        this.successMessage.set('Client created successfully!');
        this.form.reset();
        fetchData(this.clientService.getClients(), this.clients);
        closeModal('add-client');
      },
      error: (err) => {
        this.errorMessage.set('Failed to create client. Please try again.');
      },
    });
  }
}
