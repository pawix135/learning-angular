import { effect, Injectable, signal } from "@angular/core";
import type { Todo } from "../types/TTodo";

@Injectable({ providedIn: 'root' })
export class TodoService {
  todosSignal = signal<Todo[]>(this.loadTodos());

  readonly todos = this.todosSignal.asReadonly()

  constructor() {
    effect(() => {
      this.preserveTodos(this.todosSignal())
    })
  }

  addTodo(title: string): void {
    this.todosSignal.update(todos => [...todos, { id: crypto.randomUUID(), completed: false, title: title }])
  }

  removeTodo(id: string): void {
    this.todosSignal.update(todos => todos.filter(todo => todo.id !== id))
  }

  toggleTodo(id: string): void {
    this.todosSignal.update(todos => todos.map(todo => todo.id === id ? { ...todo, completed: !todo.completed } : todo))
  }

  private preserveTodos(_todos: Todo[]): void {
    try {
      localStorage.setItem('todos', JSON.stringify(_todos));
      console.debug('Todos saved to localStorage.');
    } catch (error) {
      console.error('Something went wrong while saving todos!');
    }
  }

  private loadTodos(): Todo[] {
    try {
      const todosJson = localStorage.getItem('todos');
      if (todosJson) {
        console.debug('Todos loaded from localStorage.');
        return JSON.parse(todosJson) as Todo[];
      }
      return [];
    } catch (error) {
      console.error('Something went wrong while loading todos!');
      return [];
    }
  }
}