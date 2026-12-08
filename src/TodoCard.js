
import nameAscendingIcon from "./img/name-ascending.png";
import nameDescendingIcon from "./img/name-descending.png";
import dueDateAscendingIcon from "./img/due-date-ascending.png";
import dueDateDescendingIcon from "./img/due-date-descending.png";
import lastModifiedAscendingIcon from "./img/last-modified-ascending.png";
import lastModifiedDescendingIcon from "./img/last-modified-descending.png";
import priorityLevelAscendingIcon from "./img/priority-level-ascending.png";
import priorityLevelDescendingIcon from "./img/priority-level-descending.png";

import Todo from "./Todo.js";
import sortingTable from "./sortingTable.js";


export default class TodoCard {

  #name;
  #lastModified;
  #sortBy;
  #todos;

  #isEditingName;


  constructor({name, lastModified, sortBy, todos}) {
    this.name = name;
    this.lastModified = lastModified;
    this.sortBy = sortBy;
    this.todos = this.#parseTodos(todos);

    this.isEditingName = false;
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

  get isEditingName() {
    return this.#isEditingName;
  }
  set isEditingName(isEditingName) {
    this.#isEditingName = isEditingName;
  }


  constructCard() {
    const card = this.#constructElement("div", "card");
    this.#buildCard(card);

    card.addEventListener("click", event => {
      const elClass = [...event.target.classList];
      if (elClass.includes("todo__checkbox")
        ||elClass.includes("todo__priority-level")) {
          this.sort();
          this.#buildCard(card);
      };
    });

    card.addEventListener("dblclick", event => {
      const elClass = [...event.target.classList];
      if (elClass.includes("card__name")) {
        this.isEditingName = true;
        this.sort();
        this.#buildCard(card);
      }
      if (elClass.includes("todo__name")) {
        this.sort();
        this.#buildCard(card);
      }
    });

    card.addEventListener("keyup", event => {
      const elClass = [...event.target.classList];
      if (elClass.includes("card__name-input")) {
        if (event.key === "Enter") {
          this.name = event.target.value;
          this.isEditingName = false;
          this.sort();
          this.#buildCard(card);
        }
        else if (event.key === "Escape") {
          this.isEditingName = false;
          this.#buildCard(card);
        }
      }
      else if (elClass.includes("todo__name-input")) {
        if (event.key === "Enter" || event.key === "Escape") {
          this.sort();
          this.#buildCard(card);
        }
      }
    });

    return card;
  }

  sort() {
    this.todos.sort(sortingTable[this.sortBy]);
  }


  #buildCard(card) {
    card.replaceChildren();
    const {header, todos} = this.#constructCardComponents();
    card.append(header, todos);
  }

  #constructCardComponents() {
    const header = this.#constructElement("div", "card__header");
    let name;
    const sortBy = this.#constructElement("img", "card__sort-by");
    const todos = this.#constructElement("div", "card__todos");


    if (!this.isEditingName) {
      name = this.#constructElement("p", "card__name");
      name.textContent = this.name;
    }
    else {
      name = this.#constructElement("input", "card__name-input");
      name.setAttribute("placeholder", "Enter card name...");
      name.setAttribute("value", this.name);
    }

    const sortByIconTable = {
      nameAscending: { src: nameAscendingIcon, alt: "Name Ascending" },
      nameDescending: { src: nameDescendingIcon, alt: "Name Descending" },
      dueDateAscending: { src: dueDateAscendingIcon, alt: "Due Date Ascending" },
      dueDateDescending: { src: dueDateDescendingIcon, alt: "Due Date Descending" },
      lastModifiedAscending: { src: lastModifiedAscendingIcon, alt: "Last Modified Ascending" },
      lastModifiedDescending: { src: lastModifiedDescendingIcon, alt: "Last Modified Descending" },
      priorityLevelAscending: { src: priorityLevelAscendingIcon, alt: "Priority Level Ascending" },
      priorityLevelDescending: { src: priorityLevelDescendingIcon, alt: "Priority Level Descending" }
    }

    sortBy.setAttribute("src", sortByIconTable[this.sortBy]["src"]);
    sortBy.setAttribute("alt", sortByIconTable[this.sortBy]["alt"]);


    header.append(name, sortBy);
    todos.append(...this.todos.map(todo => todo.constructTodo()));
    return {header, todos};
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

  #parseTodos(todos) {
    return todos.map(todo => new Todo(todo));
  }

}
