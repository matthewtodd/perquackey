const base = 'a'.charCodeAt(0);

export default class Fingerprint {
  #string;
  #masks;

  constructor(string) {
    this.#string = string;
    this.#masks = [];

    const charMasks = Array.from(string.toLowerCase())
      .map(char => char.charCodeAt(0))
      .map(charCode => charCode - base)
      .map(bit => 2 ** bit);

    for (const charMask of charMasks) {
      var level = 0;

      while (true) {
        if (this.#masks.length == level) {
          this.#masks[level] = 0;
        }

        if ((this.#masks[level] & charMask) == 0) {
          this.#masks[level] |= charMask;
          break;
        }

        level++;
      }
    }
  }

  get string() {
    return this.#string;
  }

  includes(other) {
    return other.includedIn(this.#masks);
  }

  includedIn(masks) {
    // TODO switch to Iterator.zip once Node 27 is released.
    for (var i = 0; i < this.#masks.length; i++) {
      if (masks.length == i) {
        return false;
      }

      if ((masks[i] | this.#masks[i]) != masks[i]) {
        return false
      }
    }

    return true;
  }
}

