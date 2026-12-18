//    ===============================
//               IMPORTS
//    ===============================

import { format } from "date-fns";
import TodoCard from "./TodoCard.js";
import TodoDeck from "./TodoDeck.js";
import exampleDeck from "./json-example.json" with { type: ".json" };
import { activeCard, activeTodo, setActiveCard } from "./untitled.js";

import "./styles.css";
import Todo from "./Todo.js";



//    ===============================
//             DOM Elements
//    ===============================

const dateToday = document.getElementById("date-today");
const grid = document.getElementById("todos-grid");
const emptyGridWrapper = document.getElementById("empty-grid-wrapper");
const createCardForm = document.getElementById("create-card-form");
const createTodoForm = document.getElementById("create-todo-form");
const updateDueForm = document.getElementById("update-due-form");



//    ===============================
//                CONFIG
//    ===============================

const date = Date();
const deck = new TodoDeck({});
const gridColumnWidth = 24;
const rem = parseFloat(getComputedStyle(document.documentElement).fontSize);

let framePending = false;
const observer = new ResizeObserver(() => {
  if (framePending) return;

  framePending = true;
  requestAnimationFrame(() => {
    framePending = false;
    loadPageElements();
  })
});





//    ===============================
//                 CORE
//    ===============================

function loadPageElements() {
  dateToday.textContent = format(date, "MMMM dd, yyyy");

  const scrollPosition = document.documentElement.scrollTop;
  buildGrid();
  document.documentElement.scrollTop = scrollPosition;
}

function buildGrid() {
  grid.replaceChildren();
  if (deck.cards.length === 0) {
    emptyGridWrapper.style.display = "flex";
  }
  else {
    emptyGridWrapper.style.display = "none";
    const columnCount = Math.trunc(grid.offsetWidth / (gridColumnWidth * rem)) || 1;
    const columns = deck.constructColumns(columnCount);
    grid.append(...columns);
  }
}


grid.addEventListener("mousedown", event => {
  const cardDeleteBtn = event.target.closest(".card__delete-btn");
  if (!cardDeleteBtn) return;
  const cardIdx = deck.cards.indexOf(activeCard);
  deck.cards.splice(cardIdx, 1);
  setActiveCard(null);
  loadPageElements();
});

createCardForm.addEventListener("submit", event => {
  event.preventDefault();
  const formData = new FormData(event.target);
  const cardName = formData.get("name");
  if (cardName.length < 1 || cardName.length > 60) return;

  const cardData = new TodoCard({ name: cardName });
  deck["cards"].push(cardData);

  loadPageElements();
  event.target.reset();
  event.target.closest("#create-card-modal").close();
});

createTodoForm.addEventListener("submit", event => {
  event.preventDefault();
  const formData = new FormData(event.target);
  const todoData = new Todo(Object.fromEntries(formData));
  activeCard["todos"].push(todoData);

  loadPageElements();
  event.target.reset();
  event.target.closest("#create-todo-modal").close();
});

updateDueForm.addEventListener("submit", event => {
  event.preventDefault();
  const formData = new FormData(event.target);
  activeTodo["dueDate"] = formData.get("dueDate");
  activeCard.buildCard();
  loadPageElements();
  event.target.reset();
  event.target.closest("#update-due-modal").close();
});



//    ===============================
//            INITIALIZATION
//    ===============================

loadPageElements();
observer.observe(grid);
