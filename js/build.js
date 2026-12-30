import { writeFileSync } from "node:fs";

import Dictionary from "./dictionary.js";
import twl06 from "./twl06.js";

const dictionary = Dictionary.build(twl06);

// Run `node js/build.js` from the project root.
writeFileSync("./js/dictionary.twl06.js", "export default " + JSON.stringify(dictionary) + ";");
