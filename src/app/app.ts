import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import TodoSection from '@shared/components/todo-section/todo-section';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, TodoSection],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('angular-test');
}
