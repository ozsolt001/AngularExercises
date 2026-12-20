import { Component } from '@angular/core';
import { combineLatest, Observable, of, zip } from 'rxjs';

@Component({
  selector: 'app-combine-latest',
  imports: [],
  templateUrl: './combine-latest.html',
  styleUrl: './combine-latest.scss',
})
export class CombineLatest {
  combinedValues: [number, string][] = [];
  //ez ugyan az
  combinedPairwiseValues: Array<[number, string]> = [];

  ngOnInit() {
    const observable1: Observable<number> = of(1,2,3,4);
    const observable2: Observable<string> = of('A', 'B', 'C', 'D');

    const combinedObservable: Observable<[number, string]> = 
      combineLatest(observable1, observable2);

    const combinedPairwiseObservables: Observable<[number, string]> = 
      zip(observable1, observable2);
    
      combinedObservable.subscribe(
        (val) => { this.combinedValues.push(val); }
      );
      combinedPairwiseObservables.subscribe(
        (val) => { this.combinedPairwiseValues.push(val); }
      );
  }

}
