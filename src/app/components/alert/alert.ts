import { Component, effect, ElementRef, input, output, signal, ViewChild } from '@angular/core';
declare var bootstrap: any;

@Component({
  selector: 'app-alert',
  imports: [],
  templateUrl: './alert.html',
  styleUrl: './alert.scss',
})
export class Alert {
  message = input<string>('');
  type = input<string>('danger');
  dismiss = output();

  @ViewChild('toastEl') toastEl!: ElementRef;

  title = input<string>('Notification');
  duration = input<number>(3000);

  constructor() {
    effect(() => {
      if (this.message()) {
        setTimeout(() => {
          const toast = new bootstrap.Toast(this.toastEl.nativeElement, {
            delay: this.duration(),
          });
          toast.show();
          setTimeout(() => this.dismiss.emit(), this.duration());
        });
      }
    });
  }
}
