// src/lib/nepali-transliterator.ts

type Mapping = Record<string, string>;

// ----------------------------------------------------
// Independent vowels
// ----------------------------------------------------

const vowels: Mapping = {
  aa: "आ",
  ai: "ऐ",
  au: "औ",

  ee: "ई",
  ii: "ई",

  oo: "ऊ",
  uu: "ऊ",

  ri: "ऋ",

  a: "अ",
  i: "इ",
  u: "उ",
  e: "ए",
  o: "ओ",
};

// ----------------------------------------------------
// Vowel matras
// ----------------------------------------------------

const matras: Mapping = {
  aa: "ा",
  ai: "ै",
  au: "ौ",

  ee: "ी",
  ii: "ी",

  oo: "ू",
  uu: "ू",

  ri: "ृ",

  a: "",
  i: "ि",
  u: "ु",
  e: "े",
  o: "ो",
};

// ----------------------------------------------------
// Consonants
//
// IMPORTANT:
// t  = त
// T  = ट
//
// d  = द
// D  = ड
//
// n  = न
// N  = ण
// ----------------------------------------------------

const consonants: Mapping = {
  // Velar
  kh: "ख",
  gh: "घ",
  ng: "ङ",
  k: "क",
  g: "ग",

  // Palatal
  chh: "छ",
  jh: "झ",
  ch: "च",
  j: "ज",
  ny: "ञ",

  // Retroflex - CAPITAL
  Th: "ठ",
  Dh: "ढ",
  T: "ट",
  D: "ड",
  N: "ण",

  // Dental - lowercase
  th: "थ",
  dh: "ध",
  t: "त",
  d: "द",
  n: "न",

  // Labial
  ph: "फ",
  bh: "भ",
  p: "प",
  b: "ब",
  m: "म",

  // Semi vowels
  y: "य",
  r: "र",
  l: "ल",
  w: "व",
  v: "व",

  // Sibilants
  Sh: "ष",
  sh: "श",
  s: "स",

  h: "ह",
};

// ----------------------------------------------------
// Conjuncts
// ----------------------------------------------------

const conjuncts: Mapping = {
  ksha: "क्ष",
  ksh: "क्ष",

  gya: "ज्ञ",
  gy: "ज्ञ",

  tra: "त्र",
  tr: "त्र",

  shra: "श्र",
  shr: "श्र",
};

// ----------------------------------------------------
// Digits
// ----------------------------------------------------

const digits: Mapping = {
  "0": "०",
  "1": "१",
  "2": "२",
  "3": "३",
  "4": "४",
  "5": "५",
  "6": "६",
  "7": "७",
  "8": "८",
  "9": "९",
};

// ----------------------------------------------------
// Common exact words
//
// These are only for spellings that are difficult
// to determine from phonetics alone.
// ----------------------------------------------------

const specialWords: Mapping = {
  ankit: "अंकित",
  ankita: "अंकिता",

  namaste: "नमस्ते",

  nepal: "नेपाल",
  nepali: "नेपाली",

  shree: "श्री",

  surendra: "सुरेन्द्र",

  krishna: "कृष्ण",

  ram: "राम",
  ramro: "राम्रो",

  mero: "मेरो",
  timro: "तिम्रो",
  hamro: "हाम्रो",

  prakash: "प्रकाश",

  shankar: "शंकर",

  kathmandu: "काठमाडौं",

  sathi: "साथी",

  kasto: "कस्तो",

  sanchai: "सन्चै",
};

// ----------------------------------------------------
// Sort longest first
// ----------------------------------------------------

const consonantKeys = Object.keys(consonants).sort((a, b) => b.length - a.length);

const conjunctKeys = Object.keys(conjuncts).sort((a, b) => b.length - a.length);

const vowelKeys = Object.keys(vowels).sort((a, b) => b.length - a.length);

// ----------------------------------------------------
// CASE-SENSITIVE matching
//
// DO NOT use toLowerCase() here.
//
// This is what makes:
//
// t != T
// d != D
// n != N
// ----------------------------------------------------

function findMatch(text: string, keys: string[]): string | null {
  for (const key of keys) {
    if (text.startsWith(key)) {
      return key;
    }
  }

  return null;
}

// ----------------------------------------------------
// Find vowel
// ----------------------------------------------------

function findVowel(text: string): string | null {
  return findMatch(text, vowelKeys);
}

// ----------------------------------------------------
// Check if text starts with a consonant
// ----------------------------------------------------

function startsWithConsonant(text: string): boolean {
  return Boolean(findMatch(text, conjunctKeys) || findMatch(text, consonantKeys));
}

// ----------------------------------------------------
// Transliterate a single word
// ----------------------------------------------------

function transliterateWord(word: string): string {
  if (!word) {
    return "";
  }

  // Exact special word lookup.
  //
  // Keep this case-sensitive so:
  //
  // ankit != ANKIT
  //
  // Normal lowercase Nepali typing works naturally.
  if (specialWords[word]) {
    return specialWords[word];
  }

  let result = "";
  let i = 0;

  while (i < word.length) {
    const remaining = word.slice(i);

    // ------------------------------------------------
    // Digit
    // ------------------------------------------------

    if (digits[word[i]]) {
      result += digits[word[i]];
      i += 1;
      continue;
    }

    // ------------------------------------------------
    // Conjunct
    //
    // ksha -> क्ष
    // gya  -> ज्ञ
    // tra  -> त्र
    // shr  -> श्र
    // ------------------------------------------------

    const conjunctKey = findMatch(remaining, conjunctKeys);

    if (conjunctKey) {
      result += conjuncts[conjunctKey];

      i += conjunctKey.length;

      const afterConjunct = word.slice(i);

      const vowelKey = findVowel(afterConjunct);

      if (vowelKey) {
        result += matras[vowelKey];
        i += vowelKey.length;
      }

      continue;
    }

    // ------------------------------------------------
    // Anusvara
    //
    // n + consonant -> ं + consonant
    //
    // ankit -> अंकित
    // pankaj -> पंकज
    // sanket -> संकेत
    //
    // BUT:
    //
    // n by itself -> न
    // N by itself -> ण
    // ------------------------------------------------

    if (word[i] === "n") {
      const afterN = word.slice(i + 1);

      if (startsWithConsonant(afterN)) {
        result += "ं";
        i += 1;
        continue;
      }
    }

    // ------------------------------------------------
    // Consonant
    // ------------------------------------------------

    const consonantKey = findMatch(remaining, consonantKeys);

    if (consonantKey) {
      const consonant = consonants[consonantKey];

      i += consonantKey.length;

      const afterConsonant = word.slice(i);

      // ------------------------------------------------
      // Vowel following consonant
      //
      // ka  -> क
      // kaa -> का
      // ki  -> कि
      // kee -> की
      // ku  -> कु
      // koo -> कू
      // ke  -> के
      // kai -> कै
      // ko  -> को
      // kau -> कौ
      // ------------------------------------------------

      const vowelKey = findVowel(afterConsonant);

      if (vowelKey) {
        result += consonant;
        result += matras[vowelKey];

        i += vowelKey.length;

        continue;
      }

      // ------------------------------------------------
      // Another consonant follows.
      //
      // Make current consonant half.
      //
      // hello:
      //
      // h + e -> हे
      // l + l -> ल्ल
      // o     -> ो
      //
      // हेल्लो
      // ------------------------------------------------

      if (startsWithConsonant(afterConsonant)) {
        result += consonant;
        result += "्";

        continue;
      }

      // ------------------------------------------------
      // Standalone consonant
      // ------------------------------------------------

      result += consonant;

      continue;
    }

    // ------------------------------------------------
    // Independent vowel
    // ------------------------------------------------

    const vowelKey = findVowel(remaining);

    if (vowelKey) {
      result += vowels[vowelKey];

      i += vowelKey.length;

      continue;
    }

    // ------------------------------------------------
    // Unknown character
    //
    // Preserve it.
    // ------------------------------------------------

    result += word[i];

    i += 1;
  }

  return result;
}

// ----------------------------------------------------
// Main function
// ----------------------------------------------------

export function transliterateNepali(input: string): string {
  if (!input) {
    return "";
  }

  return input
    .split(/(\s+)/)
    .map((part) => {
      // Preserve whitespace
      if (/^\s+$/.test(part)) {
        return part;
      }

      // Preserve punctuation
      if (!/[a-zA-Z0-9]/.test(part)) {
        return part;
      }

      return transliterateWord(part);
    })
    .join("");
}
