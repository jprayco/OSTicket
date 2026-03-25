import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'formatTextLine',
})
export class FormatTextLinePipe implements PipeTransform {

transform(value: string | null | undefined): string { 
  if (!value) return '';
  return value.replace(/\n/g, '<br>');
}

}
