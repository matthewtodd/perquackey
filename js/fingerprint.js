const a = 'a'.charCodeAt(0);
const z = 'z'.charCodeAt(0);

const levelWidth = BigInt(z - a + 1);

export default class Fingerprint {
  #string;
  #bitmask;

  constructor(string) {
    this.#string = string;
    this.#bitmask = 0n;

    const charMasks = Array.from(string.toLowerCase())
      .map(char => char.charCodeAt(0))
      .filter(charCode => (a <= charCode && charCode <= z))
      .map(charCode => charCode - a)
      .map(bit => 2 ** bit)
      .map(charMask => BigInt(charMask));

    for (const charMask of charMasks) {
      let level = 0n;

      while (true) {
        const leveledCharMask = charMask << level * levelWidth;

        if ((this.#bitmask & leveledCharMask) == 0) {
          this.#bitmask |= leveledCharMask;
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
    return other.includedBy(this.#bitmask);
  }

  includedBy(bitmask) {
    return (bitmask | this.#bitmask) == bitmask;
  }
}
