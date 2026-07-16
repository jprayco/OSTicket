import { Component, computed, effect, inject, output, signal } from '@angular/core';
import { Input } from '../../form/input/input';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Select } from '../../form/select/select';
import { closeModal } from '../../../service/util/close-modal.util';
import { UserService } from '../../../service/api/user-service';
import { passwordMatchValidator } from '../../../service/util/password-match-validator';

interface UserRequest {
  user: {
    username: string;
    email: string;
    firstName: string;
    lastName: string;
    enabled: boolean;
    credentials: [
      {
        type: string;
        value: string;
        temporary: boolean;
      },
    ];
  };
  groupId: string;
  roleName: string;
}

@Component({
  selector: 'app-user-form',
  imports: [Input, ReactiveFormsModule, CommonModule, Select],
  templateUrl: './user-form.html',
  styleUrl: './user-form.scss',
})
export class UserForm {
  private fb = inject(FormBuilder);
  userService = inject(UserService);
  company = signal<any[]>([]);
  selectedRole = signal<any>('');
  bsiId = signal<any>('');

  onSuccess = output<string>();
  onError = output<string>();

  form = this.fb.group({
    fname: ['', Validators.required],
    lname: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(8)]],
    uname: ['', Validators.required],
    company: ['', Validators.required],
    role: ['', Validators.required],
    repass: ['', [Validators.required, passwordMatchValidator('password')]],
  });

  ngOnInit(): void {
    this.loadCompany();
    this.form.get('role')?.valueChanges.subscribe((role) => {
      this.selectedRole.set(role);
      console.log(this.selectedRole());
      this.form.patchValue({ company: '' });
    });
    console.log(this.bsiId);
  }

  loadCompany() {
    this.userService.getCompanies().subscribe({
      next: (res: { id: string; name: string }[]) => {
        this.company.set(res.filter((c) => c.name !== 'BSI'));
        this.bsiId.set(res.find((c) => c.name === 'BSI')?.id);
      },
      error: (err) => console.error(err),
    });
  }

  onSubmit() {
    if (this.form.value.role !== 'Client') {
      this.form.patchValue({ company: this.bsiId() });
    }

    if (this.form.invalid) {
      console.log('fields are required');
      this.form.markAllAsTouched();
      return;
    }
    closeModal('add-user');

    const payload: UserRequest = {
      user: {
        username: this.form.value.uname!,
        email: this.form.value.email!,
        firstName: this.form.value.fname!,
        lastName: this.form.value.lname!,
        enabled: true,
        credentials: [{ type: 'password', value: this.form.value.password!, temporary: false }],
      },
      groupId: this.form.value.company!,
      roleName: this.form.value.role!,
    };

    this.userService.createUser(payload).subscribe({
      next: (res) => {
        console.log('Created!', res);
        this.form.reset();
        this.onSuccess.emit('User Created!')
      },
      error: (err) => console.error(err),
    });
  }
}
