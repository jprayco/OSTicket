import { Component, inject } from '@angular/core';
import { Layout } from '../../components/layout/layout';
import { ActionNav } from '../../components/action-nav/action-nav';
import { ClientService } from '../../service/api/client-service';

@Component({
  selector: 'app-client',
  imports: [Layout, ActionNav],
  templateUrl: './client.html',
  styleUrl: './client.scss',
})
export class Client {
  clientService = inject(ClientService);
  clients: any[] = [];

  ngOnInit(): void {
    this.clientService.getClients().subscribe({
      next: (response) => {
        this.clients = response;
        console.log('Clients : ', this.clients);
      },
      error: (err) => {
        console.error('Error fetching clients: ', err);
      },
    });
  }
}
