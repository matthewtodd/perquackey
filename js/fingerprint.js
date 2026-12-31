const a = 'a'.charCodeAt(0);
const z = 'z'.charCodeAt(0);

const levelWidth = BigInt(z - a + 1);

export default function fingerprint(string) {
  let result = 0n;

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

      if ((result & leveledCharMask) === 0n) {
        result |= leveledCharMask;
        break;
      }

      level++;
    }
  }

  return result;
}
