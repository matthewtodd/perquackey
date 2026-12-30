import Fingerprint from './fingerprint.js'

export default class Dictionary {
  #fingerprints;

  constructor(words) {
    // Indexing by fingerprint doesn't help much: in our word list, there are
    // 135,042 distinct words with 117,881 distinct fingerprints.
    this.#fingerprints = words.map((word) => new Fingerprint(word));
  }

  lookup(letters) {
    const mask = new Fingerprint(letters);

    // TODO explore generator functions?
    return this.#fingerprints
      .filter(fingerprint => mask.includes(fingerprint))
      .map(fingerprint => fingerprint.string);
  }
}
