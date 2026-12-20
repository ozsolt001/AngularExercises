import { Component, signal } from '@angular/core';
import { Header } from './components/header/header';
import { PasswordExplanation } from './components/password-explanation/password-explanation';
import { PasswordGenerator } from './components/password-generator/password-generator';
import { PasswordPwnedPasswordChecker } from './components/password-pwned-password-checker/password-pwned-password-checker';
@Component({
  selector: 'app-root',
  imports: [
    Header, 
    PasswordExplanation,
    PasswordGenerator, 
    PasswordPwnedPasswordChecker
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('password-security');
}
