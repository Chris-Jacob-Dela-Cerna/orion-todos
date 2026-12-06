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


  constructCard() {
    const card = this.#constructElement("div", "card");
    this.#buildCard(card);

    // card.addEventListener("click", () => {
    //   this.sort();
    //   this.#buildCard(card);
    // });

    return card;
  }

  sort() {
    this.todos.sort(sortingTable[this.sortBy]);
  }


  #buildCard(card) {
    card.replaceChildren();
    const {nameWrapper, todosWrapper} = this.#constructCardComponents();
    card.append(nameWrapper, todosWrapper);
  }

  #constructCardComponents() {
    const nameWrapper = this.#constructElement("div", "card__name-wrapper");
    const name = this.#constructElement("p", "card__name");
    const todosWrapper = this.#constructElement("div", "card__todos-wrapper");

    name.textContent = this.#name;

    nameWrapper.appendChild(name);
    todosWrapper.append(...this.#todos.map(todo => todo.constructTodo()));
    return {nameWrapper, todosWrapper};
  }

  #constructElement(tagName, className) {
    const tag = document.createElement(tagName);
    tag.classList.add(className);
    return tag;
  }

  #parseTodos(todos) {
    return todos.map(todo => new Todo(todo));
  }

}
