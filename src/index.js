//    ===============================
//               IMPORTS
//    ===============================

import { format, addDays } from "date-fns";
import TodoDeck from "./TodoDeck.js";
import exampleDeck from "./json-example.json" with { type: ".json" };

import "./styles.css";



//    ===============================
//             DOM Elements
//    ===============================

const grid = document.getElementById("todos-grid");
const dateToday = document.getElementById("date-today");



//    ===============================
//                CONFIG
//    ===============================

const date = Date();
const deck = new TodoDeck(exampleDeck);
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
  const columnCount = Math.trunc(grid.offsetWidth / (gridColumnWidth * rem)) || 1;
  const columns = deck.constructColumns(columnCount);
  grid.append(...columns);
}



//    ===============================
//            INITIALIZATION
//    ===============================

loadPageElements();
observer.observe(grid);
