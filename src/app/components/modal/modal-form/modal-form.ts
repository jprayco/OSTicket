import { Component, input } from '@angular/core';

@Component({
  selector: 'app-modal-form',
  imports: [],
  templateUrl: './modal-form.html',
  styleUrl: './modal-form.scss',
})
export class ModalForm {
  modalId = input('');
  title = input('');
  headerColor = input('');
  headerTextColor = input('');
}
