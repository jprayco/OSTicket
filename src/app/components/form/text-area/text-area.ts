import { Component, input } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-text-area',
  imports: [ReactiveFormsModule],
  templateUrl: './text-area.html',
  styleUrl: './text-area.scss',
})
export class TextArea {
  form = input.required<FormGroup>();
  name = input.required<string>();
  label = input<string>('');
}
