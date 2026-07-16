import { Component, inject, signal } from '@angular/core';
import { Layout } from '../../components/layout/layout';
import { Pagination } from '../../components/pagination/pagination';
import { ActionNav } from '../../components/action-nav/action-nav';
import { Alert } from '../../components/alert/alert';
import { Table } from '../../components/table/table';
import { UserService } from '../../service/api/user-service';
import { UserDTO } from '../../model/api/UserDTO';
import { Loading } from '../../components/loading/loading';
import { Router, RouterLink } from "@angular/router";
import { ModalButton } from "../../components/modal/modal-button/modal-button";
import { ModalForm } from "../../components/modal/modal-form/modal-form";
import { UserInfo } from "../../components/userManagementComponents/user-info/user-info";
import { UpdateCredentials } from "../../components/userManagementComponents/update-credentials/update-credentials";

@Component({
  selector: 'app-user-management',
  imports: [Layout, Pagination, ActionNav, Alert, Table, Loading, RouterLink, ModalButton, ModalForm, UserInfo, UpdateCredentials],
  templateUrl: './user-management.html',
  styleUrl: './user-management.scss',
})
export class UserManagement {
  userService = inject(UserService);
  successMessage = signal('');
  errorMessage = signal('');
  currentPage = signal(0);
  pageSize = signal(10);
  totalElements = signal(0);
  hasNextPage = signal(false);
  isloading = signal(false);

  selectedUser = signal('');
  selectedUserEmail = signal('')

  users = signal<UserDTO[]>([]);

  constructor(public router: Router){}

  ngOnInit() {
    this.loadUsers();
  }

  goToPage(page: number): void {
    this.currentPage.set(page);
    this.loadUsers();
  }

  handleSuccess(message: string): void {
    this.successMessage.set(message);
    this.loadUsers();
  }

  handleError(message: string): void {
    this.errorMessage.set(message);
  }

  setSelected(id: string, email: string){
    this.selectedUser.set(id)
    this.selectedUserEmail.set(email)
  }

  loadUsers() {
    this.isloading.set(true);
    this.userService.getAllUsersPaginated(this.currentPage(), this.pageSize()).subscribe({
      next: (res) => {
        this.users.set(res.results);
        console.log(res.results)
        this.totalElements.set(res.totalElements);
        this.hasNextPage.set(res.hasNextPage);
        this.isloading.set(false);
      },
      error: (err) => console.error(err),
    });
  }
}
