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

const gridColumnWidth = 24;
const rem = parseFloat(getComputedStyle(document.documentElement).fontSize);



//    ===============================
//                 CORE
//    ===============================

const deck = new TodoDeck(exampleDeck);


function loadGrid() {
  todosGrid.replaceChildren();

  const gridWidth = todosGrid.offsetWidth;
  let columns = Math.trunc(gridWidth / (gridColumnWidth * rem)) || 1;

  const arr = [];
  for (let i = 0; i < columns; i++) {
    arr.push([]);
  }

  for (const card of deck.cards) {
    let yesContinue = false;
    for (const column of arr) {
      if (column.length === 0) {
        column.push(card);
        yesContinue = true;
        break;
      }
    }
    if (yesContinue) continue;

    const tempArr = [];
    for (const column of arr) {
      let columnTodos = 0;
      for (const card of column) {
        columnTodos += card.todos.length
      }
      tempArr.push(columnTodos);
    }

    const smallestColumnIdx = tempArr.indexOf(Math.min(...tempArr));
    arr[smallestColumnIdx].push(card);

  }
  console.log(arr)

}



const observer = new ResizeObserver(() => {
  loadGrid()
})

observer.observe(todosGrid);