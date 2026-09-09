import { transliterateNepali } from "./src/lib/nepali-transliterator";

let msg = "Hello ";
msg = transliterateNepali(msg + "m"); // User types 'm'
console.log("After m:", msg);
msg = transliterateNepali(msg + "e"); // User types 'e'
console.log("After e:", msg);
