import Todo from "./Todo.js";
import sortingTable from "./sortingTable.js";

export default class TodoCard {

  #name;
  #lastModified;
  #sortBy;
  #todos;


  constructor({name, lastModified, sortBy, todos}) {
    this.name = name;
    this.lastModified = lastModified;
    this.sortBy = sortBy;
    this.todos = this.#parseTodos(todos);
  }


  get name() {
    return this.#name;
  }
  set name(name) {
    this.#name = name;
  }

  get lastModified() {
    return this.#lastModified;
  }
  set lastModified(lastModified) {
    this.#lastModified = lastModified;
  }

  get sortBy() {
    return this.#sortBy;
  }
  set sortBy(sortBy) {
    this.#sortBy = sortBy;
  }

  get todos() {
    return this.#todos;
  }
  set todos(todos) {
    this.#todos = todos;
    this.sort();
  }

  sort() {
    this.todos.sort(sortingTable[this.sortBy]);
  }

  buildCard() {
    const card = document.createElement("div");
    const nameWrapper = document.createElement("div");
    const todosWrapper = document.createElement("div");

    card.classList.add("card");
    nameWrapper.classList.add("card__name-wrapper");
    todosWrapper.classList.add("card__todos-wrapper");

    const name = document.createElement("p");
    name.classList.add("card__name");
    name.textContent = this.#name;
    nameWrapper.appendChild(name);

    todosWrapper.append(...this.#todos.map(todo => todo.buildTodo()));
    card.append(nameWrapper, todosWrapper);
    return card;
  }


  #parseTodos(todos) {
    return todos.map(todo => new Todo(todo));
  }

}