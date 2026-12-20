import { Component, DestroyRef, inject } from '@angular/core';
import { fromEvent, Observable, of, scan, toArray, map, throttleTime, Subscription, Subject, takeUntil } from 'rxjs';
import { AsyncPipe } from '@angular/common';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-pluck',
  imports: [AsyncPipe],
  templateUrl: './pluck.html',
  styleUrl: './pluck.scss',
})
export class Pluck {
  names!: Observable<string[]>;
  //3 - Old school megoldás takeUntillal
  private destroy$ = new Subject<void>();

  //2 - Ez a manuális módszer a subscription leiratkozáshoz
  //private subMouse: Subscription = new Subscription();
  //1 - takeUntilDestroy működése injektált DestroyReffel 
  //Ez az automatikus módszer a subscription leiratkozáshoz
  //private destroyRef = inject(DestroyRef);

  ngOnInit() {   
    const observable = of(
      {id: 1, name: 'Peter'},
      {id: 2, name: 'Anna'},
      {id: 3, name: 'Zsolt'}
    );

    this.names = observable.pipe(
      map(person => person.name),
      toArray()
    );

    //1 - takeUntilDestroy működése injektált DestroyReffel 
    // fromEvent<MouseEvent>(document, 'click')
    // .pipe(
    //   throttleTime(1000),
    //   map((event) => event.clientX),
    //   scan((count, clientX) => count + clientX, 0),
    //   takeUntilDestroyed(this.destroyRef)
    // )
    // .subscribe((count) => console.log(`Clicked ${count} times`))

    //2 - Ez a manuális módszer a subscription leiratkozáshoz
    // this.subMouse.add(
    //   fromEvent<MouseEvent>(document, 'click')
    //   .pipe(
    //     throttleTime(1000),
    //     map((event) => event.clientX),
    //     scan((count, clientX) => count + clientX, 0),
    //   )
    //   .subscribe((count) => console.log(`Clicked ${count} times`))
    // );

    //3 - Old school megoldás takeUntillal
    fromEvent<MouseEvent>(document, 'click')
      .pipe(
        throttleTime(1000),
        map((event) => event.clientX),
        scan((count, clientX) => count + clientX, 0),
        takeUntil(this.destroy$),
      )
      .subscribe((count) => console.log(`Clicked ${count} times`))

  }

  ngOnDestroy() : void {
    //2 - Ez a manuális módszer a subscription leiratkozáshoz
    // this.subMouse.unsubscribe();

    //3 - Old school megoldás takeUntillal
    this.destroy$.next();
    this.destroy$.complete();
  }
}
