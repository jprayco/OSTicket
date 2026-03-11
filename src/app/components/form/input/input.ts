import { Component, input, signal } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-input',
  imports: [ReactiveFormsModule],
  templateUrl: './input.html',
  styleUrl: './input.scss',
})
export class Input {
  form = input.required<FormGroup>();
  name = input.required<string>();
  label = input<string>('');
  type = input<string>('text');
  value = input<string>();
}
