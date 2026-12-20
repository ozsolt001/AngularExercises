import { AsyncPipe } from '@angular/common';
import { Component } from '@angular/core';
import { mergeMap, Observable, of, toArray } from 'rxjs';

@Component({
  selector: 'app-merge-map',
  imports: [AsyncPipe],
  templateUrl: './merge-map.html',
  styleUrl: './merge-map.scss',
})
export class MergeMap {
  outputData!: Observable<number[]>;
  
  ngOnInit(): void {
    const observable = of(1,2,3,4,5,6,7,8);
    const powertwo = (data: number) => of(data ** 2);

    this.outputData = observable.pipe(
      mergeMap((data) => {
        return powertwo(data);
      }),
      toArray()
    );
  }
}
