
import checkedIcon from "./img/checkmark-checked.jpeg";
import uncheckedIcon from "./img/checkmark-checked.jpeg";
import lowPriorityIcon from "./img/level-bar-low.jpeg";
import mediumPriorityIcon from "./img/level-bar-medium.jpeg";
import highPriorityIcon from "./img/level-bar-high.jpeg";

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
    const checkMark = document.createElement("img");
    const details = document.createElement("div");
    const name = document.createElement("p");
    const priorityLevelWrapper = document.createElement("div");
    const priorityLevel = document.createElement("img");

    todo.classList.add("todo");
    checkMarkWrapper.classList.add("todo__checkmark-wrapper");
    checkMark.classList.add("todo__checkmark");
    details.classList.add("todo__details");
    name.classList.add("todo__name");
    priorityLevelWrapper.classList.add("todo__priority-level-wrapper");
    priorityLevel.classList.add("todo__priority-level");


    if (this.isChecked) {
      checkMark.setAttribute("src", checkedIcon);
      checkMark.setAttribute("alt", "Checked Box");
    }
    else {
      checkMark.setAttribute("src", uncheckedIcon);
      checkMark.setAttribute("alt", "Unchecked Box");
    }

    name.textContent = this.#name;

    switch (this.#priorityLevel) {
      case 1:
        priorityLevel.setAttribute("src", lowPriorityIcon);
        priorityLevel.setAttribute("alt", "Low Priority Bar");
        break;
      case 2:
        priorityLevel.setAttribute("src", mediumPriorityIcon);
        priorityLevel.setAttribute("alt", "Medium Priority Bar");
        break;
      case 3:
        priorityLevel.setAttribute("src", highPriorityIcon);
        priorityLevel.setAttribute("alt", "High Priority Bar");
        break;
    }


    checkMarkWrapper.appendChild(checkMark);
    details.appendChild(name);
    priorityLevelWrapper.appendChild(priorityLevel);
    todo.append(checkMarkWrapper, details, priorityLevelWrapper);
    return todo;
  }

}