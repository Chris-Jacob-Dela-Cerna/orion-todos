
import { format, parse, addDays, isSameDay, isSameYear, isWithinInterval, isBefore } from "date-fns";
import iconTable from "./icon-table.js";


export default class Todo {

  #name;
  #dueDate;
  #isChecked;
  #lastModified;
  #priorityLevel;

  #isEditingName;


  constructor({name, dueDate, isChecked, lastModified, priorityLevel}) {
    this.name = name;
    this.dueDate = parse(dueDate, "yyyy-MM-dd HH:mm", new Date());
    this.isChecked = isChecked;
    this.lastModified = parse(lastModified, "yyyy-MM-dd HH:mm", new Date());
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


    todo.addEventListener("dblclick", event => {
      const elClasses = [...event.target.classList];
      if (elClasses.includes("todo__name")) {
        this.isEditingName = true;
        this.#buildTodo(todo);
      }
    });

    todo.addEventListener("keyup", event => {
      const elClasses = [...event.target.classList];
      if (!elClasses.includes("todo__name-input")) return;
      if (event.key === "Enter") {
        this.name = event.target.value;
        this.isEditingName = false;
        this.lastModified = new Date();
        this.#buildTodo(todo);
      }
      else if (event.key === "Escape") {
        this.isEditingName = false;
        this.#buildTodo(todo);
      }
    });

    todo.addEventListener("mousedown", event => {
      const elClasses = [...event.target.classList];
      if (elClasses.includes("todo__checkbox")) {
        this.isChecked = !this.isChecked;
        this.#buildTodo(todo);
      }
      if (elClasses.includes("todo__priority-level")) {
        if (event.button === 0)
          this.priorityLevel = this.priorityLevel < 3 ? ++this.priorityLevel : 1;
        else if (event.button === 2)
          this.priorityLevel = this.priorityLevel > 1 ? --this.priorityLevel : 3;
        this.#buildTodo(todo);
      }
    });


    return todo;
  }


  #buildTodo(todo) {
    todo.replaceChildren();
    if (this.isChecked)
      todo.classList.add("checked-todo");
    else
      todo.classList.remove("checked-todo");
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
    const dueDate = this.#constructElement("div", "todo__due-date");
    const priorityLevelWrapper = this.#constructElement("div", "todo__priority-level-wrapper");
    const priorityLevel = this.#constructElement("img", "todo__priority-level");


    if (this.isChecked) {
      checkBox.setAttribute("src", iconTable["checkedBox"]["src"]);
      checkBox.setAttribute("alt", iconTable["checkedBox"]["alt"]);
    }
    else {
      checkBox.setAttribute("src", iconTable["uncheckedBox"]["src"]);
      checkBox.setAttribute("alt", iconTable["uncheckedBox"]["alt"]);
    }

    if (!this.isEditingName) {
      name = this.#constructElement("p", "todo__name");
      name.setAttribute("title", "Double-click to Edit");
      name.textContent = this.name;
    }
    else {
      name = this.#constructElement("input", "todo__name-input");
      name.setAttribute("placeholder", "Enter todo name...");
      name.setAttribute("value", this.name);
    }

    const today = new Date();
    let timeFormat = "";
    if (!isSameDay(today, this.dueDate)) {
      timeFormat += isSameYear(today, this.dueDate) ? "MMM d 'at' " : "MMM d, yyyy 'at' ";
    }
    timeFormat += this.dueDate.getMinutes() === "00" ? "h a" : "h:mm a";
    dueDate.textContent = format(this.dueDate, timeFormat);

    const isWithinTwoDays = isWithinInterval(today, {
      start: addDays(this.dueDate, -2),
      end: this.dueDate
    })
    if (isWithinTwoDays)
      dueDate.classList.add("todo__close-due");
    else
      dueDate.classList.remove("todo__close-due");
    if (isBefore(this.dueDate, today))
      dueDate.classList.add("todo__pass-due");
    else
      dueDate.classList.remove("todo__pass-due");

    switch (this.priorityLevel) {
      case 1:
        priorityLevel.setAttribute("src", iconTable["lowPriority"]["src"]);
        priorityLevel.setAttribute("alt", iconTable["lowPriority"]["alt"]);
        priorityLevel.setAttribute("title", iconTable["lowPriority"]["title"]);
        break;
      case 2:
        priorityLevel.setAttribute("src", iconTable["mediumPriority"]["src"]);
        priorityLevel.setAttribute("alt", iconTable["mediumPriority"]["alt"]);
        priorityLevel.setAttribute("title", iconTable["mediumPriority"]["title"]);
        break;
      case 3:
        priorityLevel.setAttribute("src", iconTable["highPriority"]["src"]);
        priorityLevel.setAttribute("alt", iconTable["highPriority"]["alt"]);
        priorityLevel.setAttribute("title", iconTable["highPriority"]["title"]);
        break;
    }


    checkBoxWrapper.appendChild(checkBox);
    details.append(name, dueDate);
    priorityLevelWrapper.appendChild(priorityLevel);
    return { checkBoxWrapper, details, priorityLevelWrapper };
  }

}
