import { ChangeDetectionStrategy, Component, inject } from "@angular/core";
import { TodoService } from "src/app/services/todos-service";
import TodoItem from "../todo-item/todo-item";

@Component({
  selector: 'todo-list',
  templateUrl: "./template.html",
  styleUrl: "./styles.scss",
  imports: [TodoItem],
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush
})

export default class TodoList {
  todoService = inject(TodoService);
}