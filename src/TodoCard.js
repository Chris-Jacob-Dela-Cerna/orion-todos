
import Todo from "./Todo.js";
import { constructElement, setAttributes } from "./construct-element.js";
import iconTable from "./icon-table.js";
import sortingTable from "./sorting-table.js";
import { activeTodo, setActiveCard } from "./untitled.js";

const createTodoModal = document.getElementById("create-todo-modal");


export default class TodoCard {

  #name;
  #lastModified;
  #sortBy;
  #todos;

  #isEditingName = false;

  #card = constructElement("div", "card");


  constructor({name, lastModified, sortBy = "nameAscending", todos = []}) {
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
    this.#sort();
  }


  constructCard() {
    const cardWrapper = constructElement("div", "card-wrapper");
    const addTodoBtn = this.#constructAddTodoBtn();
    this.buildCard();

    cardWrapper.addEventListener("contextmenu", event => event.preventDefault());

    cardWrapper.addEventListener("dblclick", event => {
      const cardName = event.target.closest(".card__name");
      const todoName = event.target.closest(".todo__name");
      if (cardName) {
        this.#isEditingName = true;
        this.buildCard();
      }
      if (todoName) this.buildCard();
    });

    cardWrapper.addEventListener("keyup", event => {
      const cardNameInput = event.target.closest(".card__name-input");
      const todoNameInput = event.target.closest(".todo__name-input");
      if (cardNameInput) {
        if (event.key === "Enter") {
          const cardName = event.target.value;
          if (!(cardName.length < 1 || cardName.length > 60))
            this.name = cardName;
          this.#isEditingName = false;
          this.buildCard();
        }
        if (event.key === "Escape") {
          this.#isEditingName = false;
          this.buildCard();
        }
      }
      if (todoNameInput && (event.key === "Enter" || event.key === "Escape"))
        this.buildCard();
    });

    cardWrapper.addEventListener("mousedown", event => {
      const sortBy = event.target.closest(".card__sort-by");
      const deleteBtn = event.target.closest(".card__delete-btn");
      const addTodo = event.target.closest(".card__add-todo-btn");
      const checkBox = event.target.closest(".todo__checkbox");
      const dueDate = event.target.closest(".todo__due-date");
      const addDueDate = event.target.closest(".todo__add-due-btn");
      const todoDeleteBtn = event.target.closest(".todo__delete-btn");
      const priorityLevel = event.target.closest(".todo__priority-level");
      if (sortBy) {
        this.#cyclePriorityLevel(event.button);
        this.buildCard();
      }
      if (addTodo) {
        setActiveCard(this);
        createTodoModal.showModal();
      }
      if (deleteBtn || dueDate || addDueDate) setActiveCard(this);
      if (checkBox || priorityLevel) this.buildCard();
      if (todoDeleteBtn) {
        const todoIdx = this.todos.indexOf(activeTodo);
        this.todos.splice(todoIdx, 1);
        this.buildCard();
      }
    });

    cardWrapper.append(this.#card, addTodoBtn);
    return cardWrapper;
  }

  buildCard() {
    this.#sort();
    this.#card.replaceChildren();
    this.#card.append(...this.#constructCardComponents());
  }


  #cyclePriorityLevel(mouseBtn) {
    const sortByModes = [
      "nameAscending", "nameDescending",
      "dueDateAscending", "dueDateDescending",
      "lastModifiedAscending", "lastModifiedDescending",
      "priorityLevelAscending", "priorityLevelDescending"
    ];
    let sortByIdx = sortByModes.indexOf(this.sortBy);
    if (mouseBtn === 0)
      sortByIdx = sortByIdx < sortByModes.length - 1 ? sortByIdx + 1 : 0;
    if (mouseBtn === 2)
      sortByIdx = sortByIdx > 0 ? sortByIdx - 1 : sortByModes.length - 1;
    this.sortBy = sortByModes[sortByIdx];
  }

  #constructAddTodoBtn() {
    const addTodoBtn = constructElement("btn", "card__add-todo-btn");
    const addTodoIcon = constructElement("img", "card__add-todo-icon");
    const addTodoText = constructElement("p", "card__add-todo-text");
    addTodoIcon.src = iconTable["greyAdd"]["src"]
    addTodoIcon.alt = iconTable["greyAdd"]["alt"];
    addTodoBtn.addEventListener("mouseout", () => addTodoIcon.src = iconTable["greyAdd"]["src"]);
    addTodoBtn.addEventListener("mouseover", () => addTodoIcon.src = iconTable["blueAdd"]["src"]);
    addTodoText.textContent = "Add todo";
    addTodoBtn.append(addTodoIcon, addTodoText);
    return addTodoBtn;
  }

  #constructCardComponents() {
    const header = constructElement("div", "card__header");
    const name = this.#constructName();
    const sortBy = constructElement("img", "card__sort-by");
    setAttributes(sortBy, iconTable[this.sortBy]);
    header.append(name, sortBy);

    const todos = this.#constructTodos();
    const deleteBtn = this.#constructDeleteBtn();

    return [ header, todos, deleteBtn ];
  }

  #constructName() {
    let name;
    if (this.#isEditingName) {
      name = constructElement("input", "card__name-input");
      setAttributes(name, { placeholder: "Enter card name...", value: this.name, title: "Enter 1-60 characters" });
    }
    else {
      name = constructElement("p", "card__name");
      name.title = "Double-click to Edit";
      name.textContent = this.name;
    }
    return name;
  }

  #constructTodos() {
    const todos = constructElement("div", "card__todos");
    if (this.todos.length === 0) {
      const todosEmpty = constructElement("p", "card__empty-todos");
      todosEmpty.textContent = "No todos yet";
      todos.appendChild(todosEmpty);
    }
    else {
      todos.append(...this.todos.map(todo => todo.constructTodo()));
    }
    return todos;
  }

  #constructDeleteBtn() {
    const deleteBtn = constructElement("button", "card__delete-btn");
    const deleteIcon = constructElement("img", "card__delete-icon");
    setAttributes(deleteIcon, iconTable["greyTrash"]);
    deleteBtn.addEventListener("mouseout", () => deleteIcon.src = iconTable["greyTrash"]["src"]);
    deleteBtn.addEventListener("mouseover", () => deleteIcon.src = iconTable["redTrash"]["src"]);
    deleteBtn.appendChild(deleteIcon);
    return deleteBtn;
  }

  #parseTodos(todos) {
    return todos.map(todo => new Todo(todo));
  }

  #sort() {
    this.todos.sort(sortingTable[this.sortBy]);
  }

}
