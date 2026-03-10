import { Component, inject, input, signal } from '@angular/core';
import { Layout } from '../../components/layout/layout';
import { ActionNav } from '../../components/action-nav/action-nav';
import { ClientService } from '../../service/api/client-service';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Alert } from '../../components/alert/alert';
import { closeModal } from '../../service/util/close-modal.util';
import { Pagination } from "../../components/pagination/pagination";
import { Loading } from "../../components/loading/loading";

@Component({
  selector: 'app-client',
  imports: [Layout, ActionNav, ReactiveFormsModule, CommonModule, Alert, Pagination, Loading],
  templateUrl: './client.html',
  styleUrl: './client.scss',
})
export class Client {
  private fb = inject(FormBuilder);
  clientService = inject(ClientService);
  clients = signal<any[]>([]);

  successMessage = signal('');
  errorMessage = signal('');
  currentPage = signal(0);
  pageSize = signal(10);
  totalElements = signal(0);
  hasNextPage = signal(false);
  isloading = signal(false);

  form = this.fb.group({
    companyCode: ['', [Validators.required, Validators.minLength(3)]],
    companyName: ['', Validators.required],
    contractStart: ['', Validators.required],
    contractEnd: ['', Validators.required],
  });

  ngOnInit(): void {
    this.loadClients();
  }

  loadClients(): void {
    this.clientService.getClientPaginated(this.currentPage(), this.pageSize()).subscribe({
      next: (res) => {
        this.clients.set(res.results);
        this.totalElements.set(res.totalElements);
        this.hasNextPage.set(res.hasNextPage);
        console.log(res);
      },
      error: (err) => console.error(err),
    });
  }

  goToPage(page: number): void {
    this.currentPage.set(page);
    this.loadClients();
  }

  onSubmit() {
    if (this.form.invalid) {
      console.log('fields are required');
      this.form.markAllAsTouched();
      return;
    }
    this.isloading.set(true);
    closeModal('add-client');
    this.clientService.createClient(this.form.value).subscribe({
      next: (res) => {
        this.successMessage.set('Client created successfully!');
        this.form.reset();
        this.loadClients(); 
        this.isloading.set(false);
      },
      error: (err) => {
        this.errorMessage.set('Failed to create client. Please try again.');
      },
    });
  }
}
