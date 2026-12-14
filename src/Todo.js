
import { format, parse, isBefore, isToday, isTomorrow, isWithinInterval, addDays, getMinutes } from "date-fns";
import constructElement from "./construct-element.js";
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
    const todo = constructElement("div", "todo");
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

  #constructCheckbox() {
    const checkBox = constructElement("img", "todo__checkbox");

    if (this.isChecked) {
      checkBox.src = iconTable["checkedBox"]["src"];
      checkBox.alt = iconTable["checkedBox"]["alt"];
    }
    else {
      checkBox.src = iconTable["uncheckedBox"]["src"];
      checkBox.alt = iconTable["uncheckedBox"]["alt"];
    }

    return checkBox;
  }

  #constructName() {
    let name;

    if (!this.isEditingName) {
      name = constructElement("p", "todo__name");
      name.title = "Double-click to Edit";
      name.textContent = this.name;
    }
    else {
      name = constructElement("input", "todo__name-input");
      name.setAttribute("placeholder", "Enter todo name...");
      name.setAttribute("value", this.name);
    }

    return name;
  }

  #constructDueDate() {
    const dueDate = constructElement("div", "todo__due-date");

    const today = new Date();
    let timeFormat =
      isToday(this.dueDate) ? "'Today at' " :
      isTomorrow(this.dueDate) ? "'Tomorrow at' " :
      "MMM d 'at' ";
    timeFormat += getMinutes(this.dueDate) === 0 ? "h a" : "h:mm a";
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

    return dueDate;
  }

  #constructPriorityLevel() {
    const priorityLevel = constructElement("img", "todo__priority-level");

    switch (this.priorityLevel) {
      case 1:
        priorityLevel.src = iconTable["lowPriority"]["src"];
        priorityLevel.alt = iconTable["lowPriority"]["alt"];
        priorityLevel.title = iconTable["lowPriority"]["title"];
        break;
      case 2:
        priorityLevel.src = iconTable["mediumPriority"]["src"];
        priorityLevel.alt = iconTable["mediumPriority"]["alt"];
        priorityLevel.title = iconTable["mediumPriority"]["title"];
        break;
      case 3:
        priorityLevel.src = iconTable["highPriority"]["src"];
        priorityLevel.alt = iconTable["highPriority"]["alt"];
        priorityLevel.title = iconTable["highPriority"]["title"];
        break;
    }

    return priorityLevel;
  }

  #constructDeleteBtn() {
    const deleteBtn = constructElement("button", "todo__delete-btn");
    const deleteIcon = constructElement("img", "todo__delete-icon");

    deleteIcon.src = iconTable["greyTrash"]["src"]
    deleteIcon.title = iconTable["greyTrash"]["alt"];
    deleteIcon.title = iconTable["greyTrash"]["title"];
    deleteBtn.addEventListener("mouseout", () => deleteIcon.src = iconTable["greyTrash"]["src"]);
    deleteBtn.addEventListener("mouseover", () => deleteIcon.src = iconTable["redTrash"]["src"]);
    deleteBtn.appendChild(deleteIcon);

    return deleteBtn;
  }

  #constructTodoComponents() {
    const checkBoxWrapper = constructElement("div", "todo__checkbox-wrapper");
    const checkBox = this.#constructCheckbox();
    checkBoxWrapper.appendChild(checkBox);

    const details = constructElement("div", "todo__details");
    const name = this.#constructName();
    const dueDate = this.#constructDueDate();
    details.append(name, dueDate);

    const priorityLevelWrapper = constructElement("div", "todo__priority-level-wrapper");
    const priorityLevel = this.#constructPriorityLevel();
    const deleteBtn = this.#constructDeleteBtn();
    priorityLevelWrapper.append(priorityLevel, deleteBtn);

    return { checkBoxWrapper, details, priorityLevelWrapper };
  }

}
