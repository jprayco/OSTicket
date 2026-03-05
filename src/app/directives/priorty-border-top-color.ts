import { Directive, effect, ElementRef, inject, input } from '@angular/core';

@Directive({
  selector: '[appPriortyBorderTopColor]',
})
export class PriortyBorderTopColor {
  priority = input('Low');
  el = inject(ElementRef);

  stylesEffect = effect(() => {
    const colors: Record<string, string> = {
      'Low': '#198754',
      'Medium': '#ffc107',
      'High': '#dc3545',
      'Very High': '#fd0019',
    };

    const color = colors[this.priority()] ?? '#198754';
    this.el.nativeElement.style.borderTop = `3px solid ${color}`;
  });
}
