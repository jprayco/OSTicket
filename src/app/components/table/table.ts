import { Component, input, output } from '@angular/core';
import { ɵEmptyOutletComponent } from '@angular/router';
import { Pagination } from '../pagination/pagination';

@Component({
  selector: 'app-table',
  imports: [ɵEmptyOutletComponent, Pagination],
  templateUrl: './table.html',
  styleUrl: './table.scss',
})
export class Table {
  currentPage = input.required<number>();
  hasNextPage = input.required<boolean>();
  totalElements = input.required<number>();
  pageSize = input.required<number>();

  pageChange = output<number>();

  goToPage(page: number): void {
    this.pageChange.emit(page);
  }
}
