import { CurrencyPipe } from "@angular/common";
import { Component, EventEmitter, inject, Input, Output, signal } from "@angular/core";
import type { Todo } from "src/app/types/TTodo";

@Component({
  selector: 'todo-item',
  templateUrl: "./template.html",
  styleUrls: ["./styles.scss"],
  standalone: true,
  imports: [CurrencyPipe]
})

export default class TodoItem {
  @Input({ required: true }) todoItem!: Todo

  @Output() onToggle = new EventEmitter<string>();
  @Output() onDelete = new EventEmitter<string>();

  toggleTodo() {
    this.onToggle.emit(this.todoItem.id);
  }

  deleteTodo() {
    this.onDelete.emit(this.todoItem.id);
  }


}