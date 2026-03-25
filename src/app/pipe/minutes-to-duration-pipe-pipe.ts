import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'minutesToDurationPipe',
})
export class MinutesToDurationPipePipe implements PipeTransform {

  transform(minutes: number | null | undefined): string {
    if (minutes == null || minutes === 0) return 'N/A';

    const days = Math.floor(minutes / 1440);
    const hours = Math.floor((minutes % 1440) / 60);
    const mins = minutes % 60;

    if (days > 0) return `${days}d ${hours}h ${mins}m`;
    if (hours > 0) return `${hours}h ${mins}m`;
    return `${mins}m`;
  }

}
