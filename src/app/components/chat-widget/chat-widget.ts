import { CommonModule } from '@angular/common';
import { AfterViewChecked, ChangeDetectionStrategy, ChangeDetectorRef, Component, ElementRef, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ChatService } from '../../service/api/chat-service';
import { ChatMessage } from '../../model/api/Chat.model';

@Component({
  selector: 'app-chat-widget',
  imports: [CommonModule, FormsModule],
  templateUrl: './chat-widget.html',
  styleUrl: './chat-widget.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ChatWidget implements OnInit, OnDestroy, AfterViewChecked {
   @ViewChild('messageContainer') private messageContainer!: ElementRef<HTMLDivElement>;
  @ViewChild('inputRef') private inputRef!: ElementRef<HTMLTextAreaElement>;
 
  isOpen = false;
  isMinimized = false;
  input = '';
  loading = false;
  hasNewMessage = false;
  messages: ChatMessage[] = [];
 
  readonly quickReplies = [
    'Check my ticket status',
    'Create a new ticket',
    'Report an outage',
    'Talk to a human agent'
  ];
 
  private shouldScrollToBottom = false;
 
  constructor(
    private chatService: ChatService,
    private cdr: ChangeDetectorRef
  ) {}
 
  ngOnInit(): void {
    this.messages.push({
      id: this.newId(),
      role: 'assistant',
      content: "Hi there! I'm your support assistant. I can help you check ticket status, create new tickets, or answer questions about your infrastructure. How can I help you today?",
      timestamp: new Date(),
      status: 'sent'
    });
  }
 
  ngAfterViewChecked(): void {
    if (this.shouldScrollToBottom) {
      this.scrollToBottom();
      this.shouldScrollToBottom = false;
    }
  }
 
  ngOnDestroy(): void {}
 
  toggleOpen(): void {
    this.isOpen = !this.isOpen;
    if (this.isOpen) {
      this.hasNewMessage = false;
      this.isMinimized = false;
      this.shouldScrollToBottom = true;
      setTimeout(() => this.inputRef?.nativeElement.focus(), 150);
    }
    this.cdr.markForCheck();
  }
 
  minimize(): void {
    this.isMinimized = true;
    this.isOpen = false;
    this.cdr.markForCheck();
  }
 
  closeWidget(): void {
    this.isOpen = false;
    this.isMinimized = false;
    this.cdr.markForCheck();
  }
 
  useQuickReply(text: string): void {
    this.input = text;
    this.send();
  }
 
  send(): void {
    const text = this.input.trim();
    if (!text || this.loading) return;
 
    this.input = '';
    this.loading = true;
 
    const userMsg: ChatMessage = {
      id: this.newId(),
      role: 'user',
      content: text,
      timestamp: new Date(),
      status: 'sent'
    };
    this.messages.push(userMsg);
    this.shouldScrollToBottom = true;
    this.cdr.markForCheck();
 
    this.chatService.sendMessage(text).subscribe({
      next: (res) => {
        this.messages.push({
          id: this.newId(),
          role: 'assistant',
          content: res.reply,
          timestamp: new Date(),
          status: 'sent'
        });
        this.loading = false;
        this.shouldScrollToBottom = true;
        if (!this.isOpen) this.hasNewMessage = true;
        this.cdr.markForCheck();
        setTimeout(() => this.inputRef?.nativeElement.focus(), 50);
      },
      error: (err: Error) => {
        this.messages.push({
          id: this.newId(),
          role: 'assistant',
          content: err.message,
          timestamp: new Date(),
          status: 'error'
        });
        this.loading = false;
        this.shouldScrollToBottom = true;
        this.cdr.markForCheck();
      }
    });
  }
 
  onKeydown(event: KeyboardEvent): void {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      this.send();
    }
  }
 
  autoResize(event: Event): void {
    const el = event.target as HTMLTextAreaElement;
    el.style.height = 'auto';
    el.style.height = Math.min(el.scrollHeight, 120) + 'px';
  }
 
  trackById(_: number, msg: ChatMessage): string {
    return msg.id;
  }
 
  formatTime(date: Date): string {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  }
 
  get unreadCount(): number {
    return this.hasNewMessage ? 1 : 0;
  }
 
  private scrollToBottom(): void {
    try {
      const el = this.messageContainer?.nativeElement;
      if (el) el.scrollTop = el.scrollHeight;
    } catch {}
  }
 
  private newId(): string {
    return Date.now().toString(36) + Math.random().toString(36).slice(2);
  }
}
