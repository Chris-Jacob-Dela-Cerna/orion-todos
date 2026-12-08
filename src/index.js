//    ===============================
//               IMPORTS
//    ===============================

import TodoDeck from "./TodoDeck.js";
import exampleDeck from "./json-example.json" with { type: ".json" };

import "./styles.css";



//    ===============================
//             DOM Elements
//    ===============================

const grid = document.getElementById("todos-grid");



//    ===============================
//                CONFIG
//    ===============================

const deck = new TodoDeck(exampleDeck);
const gridColumnWidth = 24;
const rem = parseFloat(getComputedStyle(document.documentElement).fontSize);

let framePending = false;

const observer = new ResizeObserver(() => {
  if (framePending) return;

  framePending = true;
  requestAnimationFrame(() => {
    framePending = false;
    loadGrid();
  })
});



//    ===============================
//                 CORE
//    ===============================

function loadGrid() {
  const scrollPosition = document.documentElement.scrollTop;

  grid.replaceChildren();
  const columnCount = Math.trunc(grid.offsetWidth / (gridColumnWidth * rem)) || 1;
  const columns = deck.constructColumns(columnCount);
  grid.append(...columns);

  document.documentElement.scrollTop = scrollPosition;
}



//    ===============================
//            INITIALIZATION
//    ===============================

loadGrid();
observer.observe(grid);
