import { Directive, effect, ElementRef, inject, input } from '@angular/core';

@Directive({
  selector: '[appPriorityTextColor]',
})
export class PriorityTextColor {
  priority = input('LOW');
  el = inject(ElementRef);

  stylesEffect = effect(() => {
    const colors: Record<string, string> = {
      'LOW': '#198754',
      'MEDIUM': '#ffc107',
      'HIGH': '#dc3545',
      'VERY HIGH': '#fd0019',
    };

    const color = colors[this.priority()] ?? '#198754';
    this.el.nativeElement.style.color = `${color}`;
  });
}
