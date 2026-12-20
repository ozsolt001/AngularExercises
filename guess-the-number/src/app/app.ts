import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NumberGuesser } from './number-guesser/number-guesser';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NumberGuesser],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('guess-the-number');
}
