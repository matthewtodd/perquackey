export default class List {
  #columns = {};

  constructor(words) {
    for (const word of words) {
      this.#columns[word.length] ||= [];
      this.#columns[word.length].push(word);
    }

    const min = Math.min.apply(null, Object.keys(this.#columns));
    const max = Math.max.apply(null, Object.keys(this.#columns));

    for (var i = min; i <= max; i++) {
      if (!Object.hasOwn(this.#columns, i)) {
        this.#columns[i] = [];
      }
    }
  }

  // NOTE the order here and below is well-defined to be what we expect: in
  // ascending key order for non-negative numeric keys.
  get headers() {
    return Object.keys(this.#columns);
  }

  get columns() {
    return Object.values(this.#columns);
  }
}
