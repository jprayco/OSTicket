import { Component, inject, signal, WritableSignal } from '@angular/core';
import { TicketAttachment } from '../ticket-attachment/ticket-attachment';
import { CreateAttachment } from '../create-attachment/create-attachment';
import { ClientService } from '../../../service/api/client-service';
import { CategoryService } from '../../../service/api/category-service';
import { fetchData } from '../../../service/util/fetch-data.util';
import { NatureofproblemService } from '../../../service/api/natureofproblem-service';
import { ClassificationService } from '../../../service/api/classification-service';

@Component({
  selector: 'app-ticket-form',
  imports: [TicketAttachment, CreateAttachment],
  templateUrl: './ticket-form.html',
  styleUrl: './ticket-form.scss',
})
export class TicketForm {
  clientService = inject(ClientService);
  categoryService = inject(CategoryService);
  natureOfProbleService = inject(NatureofproblemService);
  classificationService = inject(ClassificationService);
  clients = signal<any[]>([]);
  categories = signal<any[]>([]);
  natureOfProblems = signal<any[]>([]);
  classifications = signal<any[]>([]);

  ngOnInit(): void {
    fetchData(this.clientService.getClients(), this.clients);
    fetchData(this.categoryService.getCategories(), this.categories);
    fetchData(this.natureOfProbleService.getNatureOfProblems(), this.natureOfProblems);
    fetchData(this.classificationService.getClassification(), this.classifications);
  }

}
