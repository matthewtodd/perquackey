import Fingerprint from './fingerprint.js'

export default class Dictionary {
  static build(words) {
    // Indexing by fingerprint doesn't help much: in our word list, there are
    // 135,042 distinct words with 117,881 distinct fingerprints.
    const fingerprints = {};

    words.forEach((word) => {
      fingerprints[word] = Fingerprint.build(word);
    });

    return new Dictionary(fingerprints);
  }

  constructor(fingerprints) {
    this.fingerprints = fingerprints;
  }

  lookup(letters) {
    const mask = Fingerprint.build(letters);

    // TODO explore generator functions?
    return Object.entries(this.fingerprints)
      .filter(([_, fingerprint]) => Fingerprint.includes(mask, fingerprint))
      .map(([word, _]) => word);
  }

  toJSON() {
    return this.fingerprints;
  }
}
