import { Directive, effect, ElementRef, inject, input } from '@angular/core';

@Directive({
  selector: '[appStatusTextColor]',
})
export class StatusTextColor {
  status = input('PASS');
  el = inject(ElementRef);
    stylesEffect = effect(() => {
    const colors: Record<string, string> = {
      'PASS': '#198754',
      'FAILED': '#fd0019',
    };

    const color = colors[this.status()] ?? '#198754';
    this.el.nativeElement.style.color = `${color}`;
  });
}
