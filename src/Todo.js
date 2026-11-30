
export default class Todo {

  #name;
  #dueDate;
  #isChecked;
  #lastModified;
  #priorityLevel;


  constructor({name, dueDate, isChecked, lastModified, priorityLevel}) {
    this.name = name;
    this.dueDate = dueDate;
    this.isChecked = isChecked;
    this.lastModified = lastModified;
    this.priorityLevel = priorityLevel;
  }


  get name() {
    return this.#name;
  }
  set name(name) {
    this.#name = name;
  }

  get dueDate() {
    return this.#dueDate;
  }
  set dueDate(dueDate) {
    this.#dueDate = dueDate;
  }

  get isChecked() {
    return this.#isChecked;
  }
  set isChecked(isChecked) {
    this.#isChecked = isChecked;
  }

  get lastModified() {
    return this.#lastModified;
  }
  set lastModified(lastModified) {
    this.#lastModified = lastModified;
  }

  get priorityLevel() {
    return this.#priorityLevel;
  }
  set priorityLevel(priorityLevel) {
    this.#priorityLevel = priorityLevel;
  }

  buildTodo() {
    const todo = document.createElement("div");
    const checkMarkWrapper = document.createElement("div");
    const details = document.createElement("div");
    const name = document.createElement("p");
    const priorityLevelWrapper = document.createElement("div");

    todo.classList.add("todo");
    checkMarkWrapper.classList.add("todo__checkmark-wrapper");
    details.classList.add("todo__details");
    name.classList.add("todo__name");
    priorityLevelWrapper.classList.add("todo__priority-level-wrapper");

    name.textContent = this.#name;
    details.appendChild(name);
    todo.append(checkMarkWrapper, details, priorityLevelWrapper);
    return todo;
  }

}