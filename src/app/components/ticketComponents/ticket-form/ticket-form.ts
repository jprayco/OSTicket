import { Component, inject, input, output, signal, WritableSignal } from '@angular/core';
import { TicketAttachment } from '../ticket-attachment/ticket-attachment';
import { CreateAttachment } from '../create-attachment/create-attachment';
import { ClientService } from '../../../service/api/client-service';
import { CategoryService } from '../../../service/api/category-service';
import { fetchData } from '../../../service/util/fetch-data.util';
import { NatureofproblemService } from '../../../service/api/natureofproblem-service';
import { ClassificationService } from '../../../service/api/classification-service';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Select } from '../../form/select/select';
import { Input } from '../../form/input/input';
import { TextArea } from '../../form/text-area/text-area';
import { CommonModule } from '@angular/common';
import Keycloak from 'keycloak-js';

@Component({
  selector: 'app-ticket-form',
  imports: [
    TicketAttachment,
    CreateAttachment,
    Select,
    Input,
    TextArea,
    ReactiveFormsModule,
    CommonModule,
  ],
  templateUrl: './ticket-form.html',
  styleUrl: './ticket-form.scss',
})
export class TicketForm {
  clientService = inject(ClientService);
  categoryService = inject(CategoryService);
  private keycloak = inject(Keycloak);
  user_roles: string[] = this.keycloak.tokenParsed?.['resource_access']?.['web']?.['roles'] ?? [];
  user_group: string = this.keycloak.tokenParsed?.['groups']?.[0] ?? '';

  natureOfProbleService = inject(NatureofproblemService);
  classificationService = inject(ClassificationService);
  clients = signal<any[]>([]);
  categories = signal<any[]>([]);
  natureOfProblems = signal<any[]>([]);
  classifications = signal<any[]>([]);

  form = input.required<FormGroup>();
  submit = output();

  isClient(): boolean {
    return this.user_roles.includes('Client');
  }

  ngOnInit(): void {
    console.log(this.user_group);
    /*     fetchData(this.clientService.getClients(), this.clients); */
    fetchData(this.categoryService.getCategories(), this.categories);
    fetchData(this.natureOfProbleService.getNatureOfProblems(), this.natureOfProblems);
    fetchData(this.classificationService.getClassification(), this.classifications);

    this.clientService.getClients().subscribe({
      next: (clients) => {
        this.clients.set(clients);
        if (this.isClient()) {
          // find company where companyCode matches user group
          const matched = clients.find((c: any) => c.companyCode === this.user_group);

          if (matched) {
            this.form().get('company')?.setValue(matched.id); // auto-select
            this.form().get('company')?.disable(); // prevent changing
          }
        }
      },
      error: (err) => console.error(err),
    });
  }
}
