import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-number-guesser',
  imports: [FormsModule],
  templateUrl: './number-guesser.html',
  styleUrl: './number-guesser.scss',
})
export class NumberGuesser {
  previousGuessedNumber: number | null = null;
  guessedNumber: number | null = null;
  solution: number;
  gameOutcome: boolean | null = null;

  private static readonly MAX = 100;
  private static readonly MAXATTEMPTS = 10;
  attempts: number = NumberGuesser.MAXATTEMPTS;

  constructor() {
    this.solution = NumberGuesser.CreateRandomNumber();
  }

  static CreateRandomNumber() {
    return Math.ceil(Math.random()*NumberGuesser.MAX);
  }

  Guess() {
    console.log(this.guessedNumber);

    if (!this.guessedNumber || this.guessedNumber > 100 || this.guessedNumber < 0) {
      return;
    }
    this.previousGuessedNumber = this.guessedNumber;
    this.attempts--;
    if (this.attempts === 0) {
      this.gameOutcome = false;
    }

    if (this.previousGuessedNumber === this.solution) {
      this.gameOutcome = true;
    }
  }

  CanResetTheGame() {
    
    if (this.gameOutcome === null) {
      return true;
    }
    
    return false;
  }

  ResetTheGame() {
    this.previousGuessedNumber = null;
    this.guessedNumber = null;
    this.solution = NumberGuesser.CreateRandomNumber();
    this.attempts = NumberGuesser.MAXATTEMPTS;
    this.gameOutcome = null;
  }
}
