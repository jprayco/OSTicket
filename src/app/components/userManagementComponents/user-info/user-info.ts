import { Component, effect, inject, input, output, signal } from '@angular/core';
import { UserDTO } from '../../../model/api/UserDTO';
import { UserService } from '../../../service/api/user-service';
import { ModalButton } from '../../modal/modal-button/modal-button';
import { ModalForm } from '../../modal/modal-form/modal-form';

@Component({
  selector: 'app-user-info',
  imports: [ModalButton, ModalForm],
  templateUrl: './user-info.html',
  styleUrl: './user-info.scss',
})
export class UserInfo {
  userService = inject(UserService);
  user = signal<UserDTO | null>(null);
  id = input('');
  setSelected = output<string | undefined>();

  constructor() {
    effect(() => {
      const id = this.id();
      if (id) {
        this.loadUser(id);
      }
    });
  }

  loadUser(id: string) {
    this.userService.getUserById(id).subscribe({
      next: (res) => {
        this.user.set(res);
      },
      error: (err) => console.error(err),
    });
  }
}
