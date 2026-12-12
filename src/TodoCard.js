
import Todo from "./Todo.js";
import iconTable from "./icon-table.js";
import sortingTable from "./sorting-table.js";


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
    this.#sort();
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


    card.addEventListener("contextmenu", event => {
      event.preventDefault();
    });

    card.addEventListener("dblclick", event => {
      const elClasses = [...event.target.classList];
      if (elClasses.includes("card__name")) {
        this.isEditingName = true;
        this.#sort();
        this.#buildCard(card);
      }
      if (elClasses.includes("todo__name")) {
        this.#sort();
        this.#buildCard(card);
      }
    });

    card.addEventListener("keyup", event => {
      const elClasses = [...event.target.classList];
      if (elClasses.includes("card__name-input")) {
        if (event.key === "Enter") {
          this.name = event.target.value;
          this.isEditingName = false;
          this.#sort();
          this.#buildCard(card);
        }
        else if (event.key === "Escape") {
          this.isEditingName = false;
          this.#sort();
          this.#buildCard(card);
        }
      }
      else if (elClasses.includes("todo__name-input")) {
        if (event.key === "Enter" || event.key === "Escape") {
          this.#sort();
          this.#buildCard(card);
        }
      }
    });

    card.addEventListener("mousedown", event => {
      const elClasses = [...event.target.classList];
      if (elClasses.includes("card__sort-by")) {
        const sortByModes = [
          "nameAscending", "nameDescending",
          "dueDateAscending", "dueDateDescending",
          "lastModifiedAscending", "lastModifiedDescending",
          "priorityLevelAscending", "priorityLevelDescending"
        ];

        let sortByIdx = sortByModes.indexOf(this.sortBy);
        if (event.button === 0)
          sortByIdx = sortByIdx < sortByModes.length - 1 ? ++sortByIdx : 0;
        else if (event.button === 2)
          sortByIdx = sortByIdx > 0 ? --sortByIdx : sortByModes.length - 1;

        this.sortBy = sortByModes[sortByIdx];
        this.#sort();
        this.#buildCard(card);
      }
      if (elClasses.includes("todo__checkbox")
        ||elClasses.includes("todo__priority-level")) {
        this.#sort();
        this.#buildCard(card);
      };
    });


    return card;
  }




  #buildCard(card) {
    card.replaceChildren();
    const {header, todos, deleteBtn} = this.#constructCardComponents();
    card.append(header, todos, deleteBtn);
  }

  #constructCardComponents() {
    const header = this.#constructElement("div", "card__header");
    let name;
    const sortBy = this.#constructElement("img", "card__sort-by");
    const todos = this.#constructElement("div", "card__todos");
    const deleteBtn = this.#constructElement("button", "card__delete-btn");
    const deleteIcon = this.#constructElement("img", "card__delete-icon");


    if (!this.isEditingName) {
      name = this.#constructElement("p", "card__name");
      name.title = "Double-click to Edit";
      name.textContent = this.name;
    }
    else {
      name = this.#constructElement("input", "card__name-input");
      name.setAttribute("placeholder", "Enter card name...");
      name.setAttribute("value", this.name);
    }

    sortBy.src = iconTable[this.sortBy]["src"];
    sortBy.alt = iconTable[this.sortBy]["alt"];
    sortBy.title = iconTable[this.sortBy]["title"];

    deleteIcon.src = iconTable["greyTrash"]["src"]
    deleteIcon.title = iconTable["greyTrash"]["alt"];
    deleteIcon.title = iconTable["greyTrash"]["title"];
    deleteBtn.addEventListener("mouseout", () => deleteIcon.src = iconTable["greyTrash"]["src"]);
    deleteBtn.addEventListener("mouseover", () => deleteIcon.src = iconTable["redTrash"]["src"]);
    deleteBtn.appendChild(deleteIcon);


    header.append(name, sortBy);
    todos.append(...this.todos.map(todo => todo.constructTodo()));
    return {header, todos, deleteBtn};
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

  #sort() {
    this.todos.sort(sortingTable[this.sortBy]);
  }

}
