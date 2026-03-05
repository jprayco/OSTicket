import { Observable } from 'rxjs';
import { WritableSignal } from '@angular/core';

export function fetchData(observable: Observable<any[]>, target: WritableSignal<any[]>): void {
  observable.subscribe({
    next: (response) => {
      target.set(response);
    },
    error: (err) => {
      console.error('Error fetching data: ', err);
    },
  });
}