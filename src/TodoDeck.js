
import TodoCard from "./TodoCard.js";
import sortingTable from "./sorting-table.js";

export default class TodoDeck {

  #sortBy;
  #cards;


  constructor({sortBy, cards}) {
    this.sortBy = sortBy;
    this.cards = this.#parseCards(cards);
  }


  get sortBy() {
    return this.#sortBy;
  }
  set sortBy(sortBy) {
    this.#sortBy = sortBy;
  }

  get cards() {
    return this.#cards;
  }
  set cards(cards) {
    this.#cards = cards;
    this.#sort();
  }


  constructColumns(columnCount) {
    let columns = Array.from({ length: columnCount }, () => []);

    this.cards.forEach(card => columns[this.#getMinColumn(columns)].push(card));
    columns = columns.map(column => this.#constructColumn(column));

    return columns;
  }


  #constructColumn(column) {
    const gridColumn = this.#constructElement("div", "todos-grid__column");
    const cards = column.map(card => card.constructCard());
    gridColumn.append(...cards);
    return gridColumn;
  }

  #constructElement(tagName, classNames) {
    const tag = document.createElement(tagName);
    if (typeof classNames === "string") {
      tag.classList.add(classNames);
    }
    else if (Array.isArray(classNames)) {
      classNames.forEach(className => tag.classList.add(className));
    }
    return tag;
  }

  #getMinColumn(columns) {
    const columnSizes = columns.map(column =>
      column.length + column.reduce((total, columnCard) => total + columnCard.todos.length, 0)
    );
    const minColumn = Math.min(...columnSizes);
    return columnSizes.indexOf(minColumn);
  }

  #parseCards(cards) {
    return cards.map(card => new TodoCard(card));
  }

  #sort() {
    this.cards.sort(sortingTable[this.sortBy]);
  }

}
