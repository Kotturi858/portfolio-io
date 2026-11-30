import { Component } from '@angular/core';
import { PortfolioChatComponent } from './portfolio-chat.component';

@Component({
  selector: 'app-chat-page',
  imports: [PortfolioChatComponent],
  template: '<app-portfolio-chat [pageMode]="true" />',
})
export class ChatPageComponent {}
