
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

  #isEditingName;


  constructor({name, dueDate, isChecked, lastModified, priorityLevel}) {
    this.name = name;
    this.dueDate = dueDate;
    this.isChecked = isChecked;
    this.lastModified = lastModified;
    this.priorityLevel = priorityLevel;

    this.isEditingName = false;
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

  get isEditingName() {
    return this.#isEditingName;
  }
  set isEditingName(isEditingName) {
    this.#isEditingName = isEditingName;
  }


  constructTodo() {
    const todo = this.#constructElement("div", "todo");
    this.#buildTodo(todo);

    todo.addEventListener("click", event => {
      const elClass = [...event.target.classList];
      if (elClass.includes("todo__checkbox")) {
        this.isChecked = !this.isChecked;
        this.#buildTodo(todo);
      }
      if (elClass.includes("todo__priority-level")) {
        this.priorityLevel < 3 ? ++this.priorityLevel : this.priorityLevel = 1;
        this.#buildTodo(todo);
      }
    });

    todo.addEventListener("dblclick", event => {
      const elClass = [...event.target.classList];
      if (elClass.includes("todo__name")) {
        this.isEditingName = true;
        this.#buildTodo(todo);
      }
    });

    todo.addEventListener("keyup", event => {
      const elClass = [...event.target.classList];
      if (!elClass.includes("todo__name-input")) return;
      if (event.key === "Enter") {
        this.name = event.target.value;
        this.isEditingName = false;
        this.#buildTodo(todo);
      }
      else if (event.key === "Escape") {
        this.isEditingName = false;
        this.#buildTodo(todo);
      }
    });

    return todo;
  }


  #buildTodo(todo) {
    todo.replaceChildren();
    const { checkBoxWrapper, details, priorityLevelWrapper } = this.#constructTodoComponents();
    todo.append(checkBoxWrapper, details, priorityLevelWrapper);
  }

  #constructElement(tagName, classNames) {
    const tag = document.createElement(tagName);
    if (typeof classNames === 'string') {
      tag.classList.add(classNames);
    }
    else if (Array.isArray(classNames)) {
      classNames.forEach(className => tag.classList.add(className));
    }
    return tag;
  }

  #constructTodoComponents() {
    const checkBoxWrapper = this.#constructElement("div", "todo__checkbox-wrapper");
    const checkBox = this.#constructElement("img", "todo__checkbox");
    const details = this.#constructElement("div", "todo__details");
    let name;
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

    if (!this.isEditingName) {
      name = this.#constructElement("p", "todo__name");
      name.textContent = this.name;
    }
    else {
      name = this.#constructElement("input", "todo__name-input");
      name.setAttribute("placeholder", "Enter todo name...");
      name.setAttribute("value", this.name);
    }

    switch (this.priorityLevel) {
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

}
