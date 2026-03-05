import { NgClass } from '@angular/common';
import { Component, input } from '@angular/core';

@Component({
  selector: 'app-modal-button',
  imports: [NgClass],
  templateUrl: './modal-button.html',
  styleUrl: './modal-button.scss',
})
export class ModalButton {
  modalId = input('');
  btnName = input('');
  btnIcon = input('');
  btnStyle = input('')
}
