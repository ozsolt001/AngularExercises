import { ChangeDetectorRef, Component } from '@angular/core';
import { DecimalPipe } from '@angular/common';

@Component({
  selector: 'app-stopwatch',
  imports: [DecimalPipe],
  templateUrl: './stopwatch.html',
  styleUrl: './stopwatch.scss',
})
export class Stopwatch {
  constructor(private cd: ChangeDetectorRef) {
    
  }
  
  timer: number = 0;
  isRunning = false;
  watch: number = -1;

  startStopToggle() {
    this.isRunning ? this.stopTheWatch() : this.startTheWatch();
  }

  startTheWatch() {
    this.watch = setInterval(() => {this.increaseTimerValue()}, 100);
    this.isRunning = true;
  }

  stopTheWatch() {
    clearInterval(this.watch);
    this.isRunning = false;
  }

  resetTheWatch() {
    clearInterval(this.watch);
    this.timer = 0;
    this.isRunning = false;
  }

  increaseTimerValue() {
    this.timer += 0.1; 
    this.cd.detectChanges();
    console.log(this.timer);
  }
}
