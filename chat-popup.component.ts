import { Component, EventEmitter, Output } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CHATBOT_API_URL } from '../../../apiendpoints/chatbotendpoint';
 

@Component({
  selector: 'app-chat-popup',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './chat-popup.component.html',
  styleUrls: ['./chat-popup.component.scss']
})

export class ChatPopupComponent {
  @Output() closeChat = new EventEmitter<void>();

  userMessage = '';
  isLoading = false;
  messages = [
    { text: 'Hello! \n I am your Yira virtual assistant ', sender: 'bot' }
  ];

  constructor(private http: HttpClient) {}

  sendMessage() {
    if (this.userMessage.trim() === '') return;

    const userText = this.userMessage.trim();

    this.messages.push({ text: userText, sender: 'user' });
    this.userMessage = '';

    this.generateBotReply(userText);
    this.scrollToBottom();
  }

  generateBotReply(userInput: string): void {
    this.isLoading = true;
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });

    this.http.post<any>(CHATBOT_API_URL, { query: userInput }, { headers }).subscribe({
      next: (res) => {
        this.isLoading = false;
        const botReply = res.response;
        this.messages.push({ text: botReply, sender: 'bot' });
        this.scrollToBottom();
      },
      error: (error) => {
        this.isLoading = false; 
        console.error('Error fetching bot response:', error);
        const botReply = 'Sorry, something went wrong!';
        this.messages.push({ text: botReply, sender: 'bot' });
        this.scrollToBottom();
      }
    });
  }

  endChat() {
    this.messages = [
      { text: 'Hello!\nI am your Yira virtual assistant ', sender: 'bot' }
    ];
    this.userMessage = '';
    this.closeChat.emit();
  }

  scrollToBottom() {
    setTimeout(() => {
      const chatBody = document.querySelector('.chat-body');
      if (chatBody) {
        chatBody.scrollTop = chatBody.scrollHeight;
      }
    },100);
  }
  

  handleKeydown(event: KeyboardEvent): void {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      this.sendMessage();
    }
  }
}



