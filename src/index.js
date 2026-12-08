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



//    ===============================
//                 CORE
//    ===============================

function loadGrid() {
  const scrollPosition = document.documentElement.scrollTop;
  grid.replaceChildren();

  const columnCount = Math.trunc(grid.offsetWidth / (gridColumnWidth * rem)) || 1;
  const columns = Array.from({ length: columnCount }, () => []);

  deck.cards.forEach(card => columns[getMinColumn(columns)].push(card));
  columns.forEach(column => grid.appendChild(buildColumn(column)));

  document.documentElement.scrollTop = scrollPosition;
}



function buildColumn(column) {
  const gridColumn = constructElement("div", "todos-grid__column");
  const cards = column.map(card => card.constructCard());
  gridColumn.append(...cards);
  return gridColumn;
}

function constructElement(tagName, classNames) {
  const tag = document.createElement(tagName);
  if (typeof classNames === 'string') {
    tag.classList.add(classNames);
  }
  else if (Array.isArray(classNames)) {
    classNames.forEach(className => tag.classList.add(className));
  }
  return tag;
}

function getMinColumn(columns) {
  const columnSizes = columns.map(column =>
    column.length + column.reduce((total, columnCard) => total + columnCard.todos.length, 0)
  );
  const minColumn = Math.min(...columnSizes);
  return columnSizes.indexOf(minColumn);
}



const observer = new ResizeObserver(() => {
  if (framePending) return;

  framePending = true;
  requestAnimationFrame(() => {
    framePending = false;
    loadGrid();
  })
});

observer.observe(grid);

loadGrid();
