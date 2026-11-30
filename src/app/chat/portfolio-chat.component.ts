import { Component, ElementRef, Input, OnDestroy, ViewChild, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { PortfolioChatService, ChatSource, ChatTurn } from './portfolio-chat.service';

type MascotState = 'idle' | 'typing' | 'thinking' | 'speaking' | 'error';
type MotionAnimate = typeof import('motion/mini').animate;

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
export class PortfolioChatComponent implements OnDestroy {
  private readonly chatService = inject(PortfolioChatService);
  private readonly router = inject(Router);

  @Input() pageMode = false;

  @ViewChild('messageInput') private messageInput?: ElementRef<HTMLInputElement>;
  @ViewChild('mascot')
  set mascot(ref: ElementRef<HTMLElement> | undefined) {
    this.mascotElement = ref?.nativeElement;
    this.stopMascotAnimations();
    if (!this.mascotElement) return;

    const element = this.mascotElement;
    void import('motion/mini').then(({ animate }) => {
      if (!element.isConnected || this.mascotElement !== element) return;
      this.motionAnimate = animate;
      this.animateMascot(this.mascotState);
    });
  }

  isOpen = false;
  isSending = false;
  draft = '';
  errorMessage = '';
  messages: VisibleMessage[] = [];
  mascotState: MascotState = 'idle';

  private mascotElement?: HTMLElement;
  private motionAnimate?: MotionAnimate;
  private mascotAnimations: Array<{ stop: () => void }> = [];
  private mascotResetTimeout?: ReturnType<typeof setTimeout>;

  readonly suggestions = [
    'What does Bharath specialize in?',
    'Tell me about Kallos Galleria',
    'How does he approach architecture?',
  ];

  ngOnDestroy(): void {
    this.clearMascotResetTimeout();
    this.stopMascotAnimations();
  }

  onDraftChange(value: string): void {
    if (!this.isSending) this.setMascotState(value.trim() ? 'typing' : 'idle');
  }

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
    this.setMascotState('thinking');

    this.chatService.send({ message: text, history }).subscribe({
      next: (response) => {
        this.messages = [
          ...this.messages,
          { role: 'assistant', content: response.answer, sources: response.sources },
        ];
        this.isSending = false;
        this.showSpeakingReaction();
      },
      error: () => {
        this.errorMessage = 'The chat service is not connected yet. Please try again later.';
        this.isSending = false;
        this.setMascotState('error');
        this.resetMascotAfter(1100);
      },
    });
  }

  private setMascotState(state: MascotState): void {
    this.mascotState = state;
    this.clearMascotResetTimeout();
    this.animateMascot(state);
  }

  private showSpeakingReaction(): void {
    this.setMascotState('speaking');
    this.resetMascotAfter(1800);
  }

  private resetMascotAfter(delay: number): void {
    this.clearMascotResetTimeout();
    this.mascotResetTimeout = setTimeout(() => {
      this.setMascotState(this.draft.trim() ? 'typing' : 'idle');
    }, delay);
  }

  private animateMascot(state: MascotState): void {
    if (!this.motionAnimate || !this.mascotElement) return;

    this.stopMascotAnimations();
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const bot = this.mascotElement.querySelector<SVGElement>('.mascot-bot');
    const eyes = this.mascotElement.querySelector<SVGElement>('.mascot-eyes');
    const mouth = this.mascotElement.querySelector<SVGElement>('.mascot-mouth');
    if (!bot || !eyes || !mouth) return;

    const play = this.motionAnimate;
    const options = (duration: number, repeat = Infinity) => ({
      duration,
      repeat,
      ease: 'easeInOut' as const,
    });

    if (state === 'idle') {
      this.mascotAnimations.push(play(bot, { transform: ['translateY(0px)', 'translateY(-1.5px)', 'translateY(0px)'] }, options(2.4)));
      this.mascotAnimations.push(play(eyes, { transform: ['scaleY(1)', 'scaleY(.12)', 'scaleY(1)'] }, { ...options(3.4), repeatDelay: 1.6 }));
    } else if (state === 'typing') {
      this.mascotAnimations.push(play(bot, { transform: ['translateX(0px)', 'translateX(1px)', 'translateX(-1px)', 'translateX(0px)'] }, options(.55)));
      this.mascotAnimations.push(play(eyes, { transform: ['translateX(0px)', 'translateX(1.2px)', 'translateX(0px)'] }, options(.55)));
    } else if (state === 'thinking') {
      this.mascotAnimations.push(play(bot, { transform: ['rotate(0deg)', 'rotate(-4deg)', 'rotate(0deg)'] }, options(1.5)));
      this.mascotAnimations.push(play(eyes, { transform: ['translateY(0px)', 'translateY(-1.5px)', 'translateY(0px)'] }, options(1.5)));
    } else if (state === 'speaking') {
      this.mascotAnimations.push(play(bot, { transform: ['translateY(0px)', 'translateY(-1px)', 'translateY(0px)'] }, options(.7)));
      this.mascotAnimations.push(play(mouth, { transform: ['scaleY(.65)', 'scaleY(1.5)', 'scaleY(.75)', 'scaleY(1.35)', 'scaleY(.65)'] }, options(.38)));
    } else {
      this.mascotAnimations.push(play(bot, { transform: ['translateX(0px)', 'translateX(-2px)', 'translateX(2px)', 'translateX(-1px)', 'translateX(0px)'] }, { ...options(.11), repeat: 2 }));
    }
  }

  private stopMascotAnimations(): void {
    this.mascotAnimations.forEach((animation) => animation.stop());
    this.mascotAnimations = [];
    this.mascotElement?.querySelectorAll<SVGElement>('.mascot-bot, .mascot-eyes, .mascot-mouth')
      .forEach((element) => element.style.removeProperty('transform'));
  }

  private clearMascotResetTimeout(): void {
    if (this.mascotResetTimeout) clearTimeout(this.mascotResetTimeout);
    this.mascotResetTimeout = undefined;
  }

  trackMessage(index: number): number {
    return index;
  }
}
