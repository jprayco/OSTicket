import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-pagination',
  imports: [],
  templateUrl: './pagination.html',
  styleUrl: './pagination.scss',
})
export class Pagination {
  currentPage = input.required<number>();
  hasNextPage = input.required<boolean>();
  totalElements = input.required<number>();
  pageSize = input.required<number>();

  pageChange = output<number>();

  goToPage(page: number): void {
    this.pageChange.emit(page);
  }

  nextPage(): void {
    if (this.hasNextPage()) {
      this.goToPage(this.currentPage() + 1);
    }
  }

  prevPage(): void {
    if (this.currentPage() > 0) {
      this.goToPage(this.currentPage() - 1);
    }
  }

  totalPages(): number {
    return Math.ceil(this.totalElements() / this.pageSize());
  }

  pages(): number[] {
    return Array.from({ length: this.totalPages() }, (_, i) => i);
  }
}
