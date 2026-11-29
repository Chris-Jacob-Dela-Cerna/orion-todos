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

const gridColumnSize = 24;



//    ===============================
//                 CORE
//    ===============================

const deck = new TodoDeck(exampleDeck);


function loadGrid() {
  todosGrid.replaceChildren();

  const gridWidth = todosGrid.offsetWidth;
  const rem = parseFloat(getComputedStyle(document.documentElement).fontSize);
  let columns = Math.trunc(gridWidth / (gridColumnSize * rem)) || 1;

  for (let i = 0; i < columns; i++) {
    todosGrid.appendChild(document.createElement("div"))
  }
}



const observer = new ResizeObserver(() => {
  loadGrid()
})

observer.observe(todosGrid);