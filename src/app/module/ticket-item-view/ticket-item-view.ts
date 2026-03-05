import { Component, input } from '@angular/core';
import { Layout } from "../../components/layout/layout";
import { NgClass } from '@angular/common';
import { TicketItemInfo } from "../../components/ticketComponents/ticket-item-info/ticket-item-info";
import { TicketItemComment } from "../../components/ticketComponents/ticket-item-comment/ticket-item-comment";
import { TicketItemActivity } from "../../components/ticketComponents/ticket-item-activity/ticket-item-activity";
import { TicketMailingItem } from "../../components/ticketComponents/ticket-mailing-item/ticket-mailing-item";
import { TicketAttachment } from "../../components/ticketComponents/ticket-attachment/ticket-attachment";
import { ModalButton } from "../../components/modal/modal-button/modal-button";
import { ModalForm } from "../../components/modal/modal-form/modal-form";
import { CreateComment } from "../../components/ticketComponents/create-comment/create-comment";
import { Acknowledge } from "../../components/ticketComponents/acknowledge/acknowledge";
import { AddMailing } from "../../components/ticketComponents/add-mailing/add-mailing";


@Component({
  selector: 'app-ticket-item-view',
  imports: [Layout, NgClass, TicketItemInfo, TicketItemComment, TicketItemActivity, TicketMailingItem, TicketAttachment, ModalButton, ModalForm, CreateComment, Acknowledge, AddMailing],
  templateUrl: './ticket-item-view.html',
  styleUrl: './ticket-item-view.scss',
})
export class TicketItemView {
  status = input('Open');
}
