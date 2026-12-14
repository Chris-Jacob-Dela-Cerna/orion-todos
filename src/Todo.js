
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
    this.dueDate = dueDate;
    this.isChecked = isChecked;
    this.lastModified = lastModified;
    this.priorityLevel = priorityLevel;
  }


  get name() {
    return this.#name;
  }
  set name(name) {
    this.#isEditingName = false;
    this.#name = name;
  }

  get dueDate() {
    return this.#dueDate;
  }
  set dueDate(dueDate) {
    if (dueDate === null) {
      this.#dueDate = dueDate;
    }
    else
      this.#dueDate = parse(dueDate, "yyyy-MM-dd HH:mm", new Date());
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
    this.#lastModified = parse(lastModified, "yyyy-MM-dd HH:mm", new Date());
  }

  get priorityLevel() {
    return this.#priorityLevel;
  }
  set priorityLevel(priorityLevel) {
    this.#priorityLevel = priorityLevel;
  }


  constructTodo() {
    const todo = constructElement("div", "todo");
    this.#buildTodo(todo);

    todo.addEventListener("dblclick", event => {
      const name = event.target.closest(".todo__name");
      if (name) {
        this.isEditingName = true;
        this.#buildTodo(todo);
      }
    });

    todo.addEventListener("keyup", event => {
      const nameInput = event.target.closest(".todo__name-input");
      if (nameInput) {
        if (event.key === "Enter") {
          this.name = event.target.value;
          this.lastModified = format(new Date(), "yyyy-MM-dd HH:mm");
          this.#buildTodo(todo);
        }
        if (event.key === "Escape") {
          this.isEditingName = false;
          this.#buildTodo(todo);
        }
      }
    });

    todo.addEventListener("mousedown", event => {
      const checkbox = event.target.closest(".todo__checkbox");
      const priorityLevel = event.target.closest(".todo__priority-level");
      if (checkbox) {
        this.isChecked = !this.isChecked;
        this.#buildTodo(todo);
      }
      if (priorityLevel) {
        if (event.button === 0)
          this.priorityLevel = this.priorityLevel < 3 ? this.priorityLevel + 1 : 1;
        if (event.button === 2)
          this.priorityLevel = this.priorityLevel > 1 ? this.priorityLevel - 1 : 3;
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
    const { checkboxWrapper, details, priorityLevelWrapper } = this.#constructTodoComponents();
    todo.append(checkboxWrapper, details, priorityLevelWrapper);
  }

  #constructCheckbox() {
    const checkbox = constructElement("img", "todo__checkbox")
    const status = this.isChecked ? "checkedBox" : "uncheckedBox";
    checkbox.src = iconTable[status]["src"];
    checkbox.alt = iconTable[status]["alt"];
    return checkbox;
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
    if (this.dueDate === null) {
      const addDueBtn = constructElement("btn", "todo__add-due-btn");
      const addDueIcon = constructElement("img", "todo__add-due-icon");
      addDueIcon.src = iconTable["greyAdd"]["src"]
      addDueIcon.alt = iconTable["greyAdd"]["alt"];
      addDueIcon.title = iconTable["greyAdd"]["title"];
      addDueBtn.addEventListener("mouseout", () => addDueIcon.src = iconTable["greyAdd"]["src"]);
      addDueBtn.addEventListener("mouseover", () => addDueIcon.src = iconTable["blueAdd"]["src"]);
      addDueBtn.appendChild(addDueIcon);
      return addDueBtn;
    }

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
    const levels = {
      1: "lowPriority",
      2: "mediumPriority",
      3: "highPriority"
    };

    const level = levels[this.priorityLevel];
    priorityLevel.src = iconTable[level]["src"];
    priorityLevel.alt = iconTable[level]["alt"];
    priorityLevel.title = iconTable[level]["title"];

    return priorityLevel;
  }

  #constructDeleteBtn() {
    const deleteBtn = constructElement("button", "todo__delete-btn");
    const deleteIcon = constructElement("img", "todo__delete-icon");

    deleteIcon.src = iconTable["greyTrash"]["src"]
    deleteIcon.alt = iconTable["greyTrash"]["alt"];
    deleteIcon.title = iconTable["greyTrash"]["title"];
    deleteBtn.appendChild(deleteIcon);
    deleteBtn.addEventListener("mouseout", () => deleteIcon.src = iconTable["greyTrash"]["src"]);
    deleteBtn.addEventListener("mouseover", () => deleteIcon.src = iconTable["redTrash"]["src"]);

    return deleteBtn;
  }

  #constructTodoComponents() {
    const checkboxWrapper = constructElement("div", "todo__checkbox-wrapper");
    const checkbox = this.#constructCheckbox();
    checkboxWrapper.appendChild(checkbox);

    const details = constructElement("div", "todo__details");
    const name = this.#constructName();
    const dueDate = this.#constructDueDate();
    details.append(name, dueDate);

    const priorityLevelWrapper = constructElement("div", "todo__priority-level-wrapper");
    const priorityLevel = this.#constructPriorityLevel();
    const deleteBtn = this.#constructDeleteBtn();
    priorityLevelWrapper.append(priorityLevel, deleteBtn);

    return { checkboxWrapper, details, priorityLevelWrapper };
  }

}
