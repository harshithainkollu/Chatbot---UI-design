import { Component } from '@angular/core';
import { ChatPopupComponent } from '../chat-popup/chat-popup.component';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-chat-icon',
  standalone: true,
  imports: [NgIf, ChatPopupComponent],
  templateUrl: './chat-icon.component.html',
  styleUrls: ['./chat-icon.component.scss']
})
export class ChatIconComponent {
  isChatOpen = false;

  toggleChat() {
    this.isChatOpen = !this.isChatOpen;
  }
}

