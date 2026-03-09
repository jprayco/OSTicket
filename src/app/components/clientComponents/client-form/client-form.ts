import { HttpClient } from '@angular/common/http';
import { Component, ElementRef, inject, input, output, signal, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ClientService } from '../../../service/api/client-service';
import { CommonModule } from '@angular/common';
import { Input } from '../../form/input/input';
import { Alert } from '../../alert/alert';
declare var bootstrap: any;

@Component({
  selector: 'app-client-form',
  imports: [ReactiveFormsModule, CommonModule, Input],
  templateUrl: './client-form.html',
  styleUrl: './client-form.scss',
})
export class ClientForm {
  form = input.required<FormGroup>();
  submit = output();   
}
