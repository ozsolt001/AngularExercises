import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MergeMap } from './merge-map/merge-map';
import { CombineLatest } from './combine-latest/combine-latest';
import { Pluck } from './pluck/pluck';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, MergeMap, CombineLatest, Pluck],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('rxJsExercise');
}
