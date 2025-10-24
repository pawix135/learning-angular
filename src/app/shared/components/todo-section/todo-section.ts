import { Component } from "@angular/core";
import TodoInput from "./todo-input/todo-input";
import TodoList from "./todo-list/todo-list";

@Component({
  selector: "todo-section",
  standalone: true,
  templateUrl: "./template.html",
  styleUrl: "./styles.scss",
  imports: [TodoInput, TodoList]
})

export default class TodoSection { }