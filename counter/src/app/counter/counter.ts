import { Component } from '@angular/core';
import { NgClass } from '@angular/common';

@Component({
  selector: 'app-counter',
  imports: [NgClass],
  templateUrl: './counter.html',
  styleUrl: './counter.scss',
})
export class Counter {
  counter: number = 5;
positive: any;
neutral: any;
negative: any;
default: any;

  increment() {
    this.counter++;
  }

  decrement() {
    this.counter--;
  }

  getStatus() {
    if (this.counter > 0) {
      return "positive";
    } else if (this.counter === 0) {
      return "neutral";
    } else {
      return "negative";
    }
  }
}
