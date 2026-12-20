import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('profile-card');

  name: string = 'John Doe';
  age: number = 30;
  description: string = 'A passsionate developer learning Angular';
}
