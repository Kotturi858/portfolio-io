import { Component, ElementRef, Input, ViewChild, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { PortfolioChatService, ChatSource, ChatTurn } from './portfolio-chat.service';

interface VisibleMessage {
  role: 'user' | 'assistant';
  content: string;
  sources?: ChatSource[];
}

@Component({
  selector: 'app-portfolio-chat',
  imports: [FormsModule],
  templateUrl: './portfolio-chat.component.html',
  styleUrl: './portfolio-chat.component.scss',
})
export class PortfolioChatComponent {
  private readonly chatService = inject(PortfolioChatService);
  private readonly router = inject(Router);

  @Input() pageMode = false;

  @ViewChild('messageInput') private messageInput?: ElementRef<HTMLInputElement>;

  isOpen = false;
  isSending = false;
  draft = '';
  errorMessage = '';
  messages: VisibleMessage[] = [];

  readonly suggestions = [
    'What does Bharath specialize in?',
    'Tell me about Kallos Galleria',
    'How does he approach architecture?',
  ];

  toggle(): void {
    if (this.pageMode) {
      const returnUrl = history.state?.returnUrl;
      void this.router.navigateByUrl(typeof returnUrl === 'string' ? returnUrl : '/');
      return;
    }

    if (window.matchMedia('(max-width: 700px)').matches) {
      void this.router.navigate(['/chat'], { state: { returnUrl: this.router.url } });
      return;
    }

    this.isOpen = !this.isOpen;
    if (this.isOpen) {
      setTimeout(() => this.messageInput?.nativeElement.focus());
    }
  }

  send(message = this.draft): void {
    const text = message.trim();
    if (!text || this.isSending) return;

    const history: ChatTurn[] = this.messages.map(({ role, content }) => ({ role, content }));
    this.messages = [...this.messages, { role: 'user', content: text }];
    this.draft = '';
    this.errorMessage = '';
    this.isSending = true;

    this.chatService.send({ message: text, history }).subscribe({
      next: (response) => {
        this.messages = [
          ...this.messages,
          { role: 'assistant', content: response.answer, sources: response.sources },
        ];
        this.isSending = false;
      },
      error: () => {
        this.errorMessage = 'The chat service is not connected yet. Please try again later.';
        this.isSending = false;
      },
    });
  }

  trackMessage(index: number): number {
    return index;
  }
}
