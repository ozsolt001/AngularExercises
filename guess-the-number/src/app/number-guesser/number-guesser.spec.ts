import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NumberGuesser } from './number-guesser';

describe('NumberGuesser', () => {
  let component: NumberGuesser;
  let fixture: ComponentFixture<NumberGuesser>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NumberGuesser],
    }).compileComponents();

    fixture = TestBed.createComponent(NumberGuesser);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
