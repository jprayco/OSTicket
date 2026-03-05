import { Directive, effect, ElementRef, inject, input } from '@angular/core';

@Directive({
  selector: '[appTitleTextColor]',
})
export class TitleTextColor {
  priority = input('Low');
  el = inject(ElementRef);

  stylesEffect = effect(() => {
    this.el.nativeElement.style.color = this.priority() === 'Very High' ? '#fd0019' : "";
  });
}
