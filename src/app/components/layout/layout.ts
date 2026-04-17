import { Component, input } from '@angular/core';
import { Header } from "../header/header";
import { Sidebar } from '../sidebar/sidebar';
import { ChatWidget } from "../chat-widget/chat-widget";

@Component({
  selector: 'app-layout',
  imports: [Header, Sidebar, ChatWidget],
  templateUrl: './layout.html',
  styleUrl: './layout.scss',
})
export class Layout {

}
