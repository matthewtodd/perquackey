export default class List {
  #columns;
  #min;
  #max;

  constructor(words) {
    this.#columns = {};

    for (const word of words) {
      this.#columns[word.length] ||= [];
      this.#columns[word.length].push(word);
    }

    this.#min = Math.min.apply(null, Object.keys(this.#columns));
    this.#max = Math.max.apply(null, Object.keys(this.#columns));
  }

  get headers() {
    const result = [];
    for (var i = this.#min; i <= this.#max; i++) {
      result.push(String(i));
    }
    return result;
  }

  get columns() {
    const result = [];
    for (var i = this.#min; i <= this.#max; i++) {
      result.push(this.#columns[i] || []);
    }
    return result;
  }
}
