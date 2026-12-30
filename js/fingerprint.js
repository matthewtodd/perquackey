const base = 'a'.charCodeAt(0);

export default class Fingerprint {
  constructor(string) {
    this.string = string;
    this.mask = [];

    const bits = Array.from(string.toLowerCase(), char => char.charCodeAt(0))
      .map(charCode => 2 ** (charCode - base));

    for (const bit of bits) {
      var level = 0;
      while (true) {
        if (this.mask.length == level) {
          this.mask[level] = 0;
        }

        if ((this.mask[level] & bit) == 0) {
          this.mask[level] |= bit;
          break;
        }

        level++;
      }
    }
  }

  includes(other) {
    for (var i = 0; i < other.mask.length; i++) {
      if (this.mask.length == i) {
        return false;
      }

      if ((this.mask[i] | other.mask[i]) != this.mask[i]) {
        return false
      }
    }

    return true;
  }
}

