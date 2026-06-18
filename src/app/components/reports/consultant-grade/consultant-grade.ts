import { Component, input } from '@angular/core';

@Component({
  selector: 'app-consultant-grade',
  imports: [],
  templateUrl: './consultant-grade.html',
  styleUrl: './consultant-grade.scss',
})
export class ConsultantGrade {
  name = input<string>();
  grade = input<number>(0);

  protected readonly Math = Math;
}
