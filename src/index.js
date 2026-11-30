//    ===============================
//               IMPORTS
//    ===============================

import TodoDeck from "./TodoDeck.js";
import exampleDeck from "./json-example.json" with { type: ".json" }

import "./styles.css";



//    ===============================
//             DOM Elements
//    ===============================

const todosGrid = document.getElementById("todos-grid");



//    ===============================
//                CONFIG
//    ===============================

const deck = new TodoDeck(exampleDeck);
const gridColumnWidth = 24;
const rem = parseFloat(getComputedStyle(document.documentElement).fontSize);

let framePending = false;



//    ===============================
//                 CORE
//    ===============================

function loadGrid() {
  todosGrid.replaceChildren();

  const gridWidth = todosGrid.offsetWidth;
  const gridColumnCount = Math.trunc(gridWidth / (gridColumnWidth * rem)) || 1;
  const gridColumns = Array.from({ length: gridColumnCount }, () => []);

  for (const card of deck.cards) {
    const gridColumnWeights = gridColumns.map(column =>
      column.length + column.reduce((total, columnCard) => total + columnCard.todos.length, 0)
    );

    const smallestColumn = Math.min(...gridColumnWeights);
    const smallestColumnIdx = gridColumnWeights.indexOf(smallestColumn);
    gridColumns[smallestColumnIdx].push(card);
  }

  gridColumns.forEach(column => {
    const columnContainer = document.createElement("div");
    columnContainer.classList.add("todos-grid__column");
    columnContainer.append(...column.map(card => card.buildCard()));
    todosGrid.appendChild(columnContainer);
  })
}



const observer = new ResizeObserver(() => {
  if (framePending) return;
  framePending = true;

  requestAnimationFrame(() => {
    framePending = false;
    loadGrid();
  })
});

observer.observe(todosGrid);