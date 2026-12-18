
import { format, parse, isBefore, isToday, isTomorrow, isWithinInterval, addDays, getMinutes } from "date-fns";
import { constructElement, setAttributes } from "./construct-element.js";
import iconTable from "./icon-table.js";
import { setActiveTodo } from "./untitled.js";

const updateDueModal = document.getElementById("update-due-modal");
const newDueDate = document.getElementById("new-due-date");


export default class Todo {

  #name;
  #dueDate;
  #isChecked;
  #lastModified;
  #priorityLevel;

  #isEditingName;


  constructor({name, dueDate = null, isChecked = false, lastModified = new Date(), priorityLevel = 1}) {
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
    if (dueDate === null || dueDate.length === 0) {
      this.#dueDate = null;
      return;
    }
    if (typeof dueDate === "string")
      dueDate = parse(dueDate.replace("T", " "), "yyyy-MM-dd HH:mm", new Date());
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
    if (typeof lastModified === "string")
      this.#lastModified = parse(lastModified, "yyyy-MM-dd HH:mm", new Date());
    else
      this.#lastModified = lastModified;
  }

  get priorityLevel() {
    return this.#priorityLevel;
  }
  set priorityLevel(priorityLevel) {
    this.#priorityLevel = Number(priorityLevel);
  }


  constructTodo() {
    const todo = constructElement("div", "todo");
    this.buildTodo(todo);

    todo.addEventListener("dblclick", event => {
      const name = event.target.closest(".todo__name");
      if (name) {
        this.isEditingName = true;
        this.buildTodo(todo);
      }
    });

    todo.addEventListener("keyup", event => {
      const nameInput = event.target.closest(".todo__name-input");
      if (nameInput) {
        if (event.key === "Enter") {
          const cardName = event.target.value;
          if (!(cardName.length < 1 || cardName.length > 60)) {
            this.name = cardName;
            this.lastModified = format(new Date(), "yyyy-MM-dd HH:mm");
          }
          this.isEditingName = false;
          this.buildTodo(todo);
        }
        if (event.key === "Escape") {
          this.isEditingName = false;
          this.buildTodo(todo);
        }
      }
    });

    todo.addEventListener("mousedown", event => {
      const checkbox = event.target.closest(".todo__checkbox");
      const dueDate = event.target.closest(".todo__due-date");
      const addDueDate = event.target.closest(".todo__add-due-btn");
      const priorityLevel = event.target.closest(".todo__priority-level");
      const deleteBtn = event.target.closest(".todo__delete-btn");
      if (checkbox) {
        this.isChecked = !this.isChecked;
        this.buildTodo(todo);
      }
      if (dueDate || addDueDate) {
        setActiveTodo(this);
        if (this.#dueDate !== null)
          newDueDate.value = format(this.#dueDate, "yyyy-MM-dd'T'HH:mm");
        updateDueModal.showModal();
      }
      if (deleteBtn) setActiveTodo(this);
      if (priorityLevel) {
        if (event.button === 0)
          this.priorityLevel = this.priorityLevel < 3 ? this.priorityLevel + 1 : 1;
        if (event.button === 2)
          this.priorityLevel = this.priorityLevel > 1 ? this.priorityLevel - 1 : 3;
        this.buildTodo(todo);
      }
    });

    return todo;
  }


  buildTodo(todo) {
    todo.replaceChildren();
    if (this.isChecked)
      todo.classList.add("checked-todo");
    else
      todo.classList.remove("checked-todo");
    todo.append(...this.#constructTodoComponents());
  }

  #constructTodoComponents() {
    const checkboxWrapper = constructElement("div", "todo__checkbox-wrapper");
    const checkbox = this.#constructCheckbox();
    checkboxWrapper.appendChild(checkbox);

    const details = constructElement("div", "todo__details");
    const name = this.#constructName();
    let dueDate;
    if (this.dueDate !== null)
      dueDate = this.#constructDueDate();
    else
      dueDate = this.#constructAddDueDate();
    details.append(name, dueDate);

    const actions = constructElement("div", "todo__actions");
    const priorityLevel = this.#constructPriorityLevel();
    const deleteBtn = this.#constructDeleteBtn();
    actions.append(priorityLevel, deleteBtn);

    return [ checkboxWrapper, details, actions ];
  }

  #constructCheckbox() {
    const checkbox = constructElement("img", "todo__checkbox")
    const status = this.isChecked ? "checkedBox" : "uncheckedBox";
    setAttributes(checkbox, iconTable[status]);
    return checkbox;
  }

  #constructName() {
    let name;
    if (this.isEditingName) {
      name = constructElement("input", "todo__name-input");
      setAttributes(name, { placeholder: "Enter todo name...", value: this.name, title: "Enter 1-60 characters" });
    }
    else {
      name = constructElement("p", "todo__name");
      name.title = "Double-click to Edit";
      name.textContent = this.name;
    }
    return name;
  }

  #constructAddDueDate() {
    const addDueBtn = constructElement("btn", "todo__add-due-btn");
    const addDueIcon = constructElement("img", "todo__add-due-icon");
    setAttributes(addDueIcon, iconTable["greyAdd"]);
    addDueBtn.addEventListener("mouseout", () => addDueIcon.src = iconTable["greyAdd"]["src"]);
    addDueBtn.addEventListener("mouseover", () => addDueIcon.src = iconTable["blueAdd"]["src"]);
    addDueBtn.appendChild(addDueIcon);
    return addDueBtn;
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
    });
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
    setAttributes(priorityLevel, iconTable[levels[this.priorityLevel]]);
    return priorityLevel;
  }

  #constructDeleteBtn() {
    const deleteBtn = constructElement("button", "todo__delete-btn");
    const deleteIcon = constructElement("img", "todo__delete-icon");
    setAttributes(deleteIcon, iconTable["greyTrash"]);
    deleteBtn.appendChild(deleteIcon);
    deleteBtn.addEventListener("mouseout", () => deleteIcon.src = iconTable["greyTrash"]["src"]);
    deleteBtn.addEventListener("mouseover", () => deleteIcon.src = iconTable["redTrash"]["src"]);
    return deleteBtn;
  }

  #updateLastModified() {

  }
}
