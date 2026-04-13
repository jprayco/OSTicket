import { Component, inject, input, signal } from '@angular/core';
import { Layout } from '../../components/layout/layout';
import { ActionNav } from '../../components/action-nav/action-nav';
import { ClientService } from '../../service/api/client-service';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Alert } from '../../components/alert/alert';
import { closeModal } from '../../service/util/close-modal.util';
import { Pagination } from '../../components/pagination/pagination';
import { Loading } from '../../components/loading/loading';

@Component({
  selector: 'app-client',
  imports: [Layout, ActionNav, ReactiveFormsModule, CommonModule, Alert, Pagination, Loading],
  templateUrl: './client.html',
  styleUrl: './client.scss',
})
export class Client {
  clientService = inject(ClientService);
  clients = signal<any[]>([]);

  successMessage = signal('');
  errorMessage = signal('');
  currentPage = signal(0);
  pageSize = signal(10);
  totalElements = signal(0);
  hasNextPage = signal(false);
  isloading = signal(false);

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

  handleSuccess(message: string): void {
    this.successMessage.set(message);
    this.loadClients();
  }

  handleError(message: string): void {
    this.errorMessage.set(message);
  }


}
