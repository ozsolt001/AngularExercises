import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TicTacToe } from './tic-tac-toe/tic-tac-toe';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, TicTacToe],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('tic-tac-toe');
}
