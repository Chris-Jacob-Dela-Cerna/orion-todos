
import checkedBoxIcon from "./img/checkbox-checked.png";
import uncheckedBoxIcon from "./img/checkbox-unchecked.png";
import lowPriorityIcon from "./img/priority-bar-low.png";
import mediumPriorityIcon from "./img/priority-bar-medium.png";
import highPriorityIcon from "./img/priority-bar-high.png";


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


  constructTodo() {
    const todo = this.#constructElement("div", "todo");
    const { checkBoxWrapper, details, priorityLevelWrapper } = this.#constructTodoComponents();
    todo.append(checkBoxWrapper, details, priorityLevelWrapper);

    todo.addEventListener("click", event => {
      if (![...event.target.classList].includes("todo__checkbox")) return;

      this.#isChecked = !this.#isChecked;
      this.#buildTodo(todo);
    });

    return todo;
  }


  #buildTodo(todo) {
    todo.replaceChildren();
    const { checkBoxWrapper, details, priorityLevelWrapper } = this.#constructTodoComponents();
    todo.append(checkBoxWrapper, details, priorityLevelWrapper);
  }

  #constructTodoComponents() {
    const checkBoxWrapper = this.#constructElement("div", "todo__checkbox-wrapper");
    const checkBox = this.#constructElement("img", "todo__checkbox");
    const details = this.#constructElement("div", "todo__details");
    const name = this.#constructElement("p", "todo__name");
    const priorityLevelWrapper = this.#constructElement("div", "todo__priority-level-wrapper");
    const priorityLevel = this.#constructElement("img", "todo__priority-level");


    if (this.isChecked) {
      checkBox.setAttribute("src", checkedBoxIcon);
      checkBox.setAttribute("alt", "Checked Box");
    }
    else {
      checkBox.setAttribute("src", uncheckedBoxIcon);
      checkBox.setAttribute("alt", "Unchecked Box");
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


    checkBoxWrapper.appendChild(checkBox);
    details.appendChild(name);
    priorityLevelWrapper.appendChild(priorityLevel);
    return { checkBoxWrapper, details, priorityLevelWrapper };
  }

  #constructElement(tagName, className) {
    const tag = document.createElement(tagName);
    tag.classList.add(className);
    return tag;
  }

}