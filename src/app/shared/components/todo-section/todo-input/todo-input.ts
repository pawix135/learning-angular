import { Component, inject } from "@angular/core";
import { FormControl, ReactiveFormsModule } from "@angular/forms"
import { TodoService } from "src/app/services/todos-service";
@Component({
  selector: "todo-input",
  templateUrl: "./template.html",
  styleUrl: "./styles.scss",
  imports: [ReactiveFormsModule],
  standalone: true,
})

export default class TodoInput {
  todoService = inject(TodoService)
  titleControl = new FormControl("", { nonNullable: true, updateOn: "change" });

  addTodo(e: SubmitEvent): void {
    e.preventDefault();

    if (this.titleControl.value.length < 1) return;
    console.debug('heelo', this.titleControl.value);

    this.todoService.addTodo(this.titleControl.value!)
  }
}