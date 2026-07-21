import {
  mulberry32,
  gcd,
  fmt,
  shuffle,
  randInt,
  choice,
  buildOptions,
} from "./prng";
import type { Bilingual, RawQuestion } from "./types";

type Gen = (i: number) => RawQuestion;

const b = (tr: string, en: string): Bilingual => ({ tr, en });

function numOpts(values: number[], rng: () => number) {
  const { options, correct } = buildOptions(values, rng);
  return { tr: options, en: options, correct };
}

function strOpts(correct: string, distractors: string[], rng: () => number) {
  const all = shuffle([correct, ...distractors], rng);
  return { tr: all, en: all, correct: all.indexOf(correct) };
}

// ---------------- LESSON 1: Temel Kavramlar & Sayılar ----------------
const L1: Gen[] = [
  // consecutive integers
  (i) => {
    const rng = mulberry32(1100 + i);
    const n = randInt(rng, 3, 6);
    const start = randInt(rng, 3, 20);
    const sum = (n * (2 * start + n - 1)) / 2;
    const end = start + n - 1;
    const mode = randInt(rng, 0, 1);
    if (mode === 0) {
      const c = sum;
      const o = numOpts([c, c + n, c - n, c + 2 * n, c - 2 * n], rng);
      return {
        topic: "temel-kavramlar",
        difficulty: 1,
        q: b(
          `${n} ardışık tam sayının toplamı ${fmt(sum)} ise, bu sayıların en büyüğü kaçtır?`,
          `The sum of ${n} consecutive integers is ${fmt(sum)}. What is the largest of them?`,
        ),
        options: o,
        correct: o.correct,
        explanation: b(
          `Sayılar ${start}, ${start + 1}, ..., ${end} dir. Toplam ${fmt(sum)} ve en büyük ${end} dir.`,
          `The numbers are ${start}, ${start + 1}, ..., ${end}. The sum is ${fmt(sum)} and the largest is ${end}.`,
        ),
      };
    } else {
      const c = start;
      const o = numOpts([c, c + 1, c - 1, c + n, c - n], rng);
      return {
        topic: "temel-kavramlar",
        difficulty: 1,
        q: b(
          `${n} ardışık tam sayının toplamı ${fmt(sum)} ise, bu sayıların en küçüğü kaçtır?`,
          `The sum of ${n} consecutive integers is ${fmt(sum)}. What is the smallest of them?`,
        ),
        options: o,
        correct: o.correct,
        explanation: b(
          `En küçük sayı ${start} dir; ardışık sayılar ${start} ile ${end} arasındadır.`,
          `The smallest number is ${start}; the consecutive numbers run from ${start} to ${end}.`,
        ),
      };
    }
  },
  // odd/even parity
  (i) => {
    const rng = mulberry32(1200 + i);
    const x = randInt(rng, 2, 9) * 2; // even
    const c = "x + 1";
    const o = strOpts(c, ["x", "2x", "x - 1", "x / 2"], rng);
    return {
      topic: "temel-kavramlar",
      difficulty: 1,
      q: b(
        `x çift bir tam sayı olduğuna göre aşağıdakilerden hangisi daima tek sayıdır?`,
        `If x is an even integer, which of the following is always odd?`,
      ),
      options: o,
      correct: o.correct,
      explanation: b(
        `Çift sayıya 1 eklenirse tek sayı olur; dolayısıyla x + 1 tek sayıdır.`,
        `Adding 1 to an even number gives an odd number, so x + 1 is always odd.`,
      ),
    };
  },
  // divisibility (smallest positive addend for divisibility by 3)
  (i) => {
    const rng = mulberry32(1300 + i);
    const num = randInt(rng, 10, 99);
    const rem = num % 3;
    const add = rem === 0 ? 3 : 3 - rem; // smallest POSITIVE addend
    const o = numOpts([add, add + 3, add + 1, (add % 3 === 0 ? add + 2 : add + 3), add - 3 < 0 ? add + 6 : add - 3], rng);
    return {
      topic: "temel-kavramlar",
      difficulty: 2,
      q: b(
        `${num} sayısına eklenince 3 ile tam bölünebilen en küçük pozitif tam sayı kaçtır?`,
        `What is the smallest positive integer that must be added to ${num} to make it divisible by 3?`,
      ),
      options: o,
      correct: o.correct,
      explanation: b(
        `${num} sayısının 3 ile bölümünden kalan ${rem} dir; tam bölünmesi için ${add} eklenmelidir.`,
        `${num} leaves remainder ${rem} when divided by 3; we must add ${add} to make it divisible.`,
      ),
    };
  },
  // prime factor / count
  (i) => {
    const rng = mulberry32(1400 + i);
    const base = choice(rng, [2, 3, 5, 7]);
    const p = randInt(rng, 2, 3);
    const num = base ** p;
    const c = base;
    const o = numOpts([c, c + 1, c + 2, c * 2, c - 1], rng);
    return {
      topic: "temel-kavramlar",
      difficulty: 2,
      q: b(
        `${num} sayısının asal çarpanı kaçtır?`,
        `What is the prime factor of ${num}?`,
      ),
      options: o,
      correct: o.correct,
      explanation: b(
        `${num} = ${base}^${p} olduğundan tek asal çarpanı ${base} dir.`,
        `Since ${num} = ${base}^${p}, its only prime factor is ${base}.`,
      ),
    };
  },
  // two-digit digit reversal
  (i) => {
    const rng = mulberry32(1500 + i);
    const t = randInt(rng, 2, 8);
    const o = randInt(rng, 1, 9);
    const num = 10 * t + o;
    const rev = 10 * o + t;
    const diff = num - rev;
    const c = diff;
    const o2 = numOpts([c, -c, c + 9, c - 9, c / 2], rng);
    return {
      topic: "temel-kavramlar",
      difficulty: 2,
      q: b(
        `Bir sayının rakamları ${t} ve ${o} olan iki basamaklı sayı ile rakamları ters çevrilmiş hali arasındaki fark kaçtır?`,
        `What is the difference between the two-digit number with digits ${t} and ${o} and its digit reversal?`,
      ),
      options: o2,
      correct: o2.correct,
      explanation: b(
        `Sayı ${num}, tersi ${rev}; fark ${num} - ${rev} = ${fmt(diff)}.`,
        `The number is ${num}, reversal is ${rev}; difference = ${fmt(diff)}.`,
      ),
    };
  },
  // GCD / LCM
  (i) => {
    const rng = mulberry32(1600 + i);
    const pairs: [number, number][] = [
      [12, 18],
      [24, 36],
      [15, 25],
      [20, 30],
      [16, 24],
      [18, 27],
    ];
    const [a, bb] = choice(rng, pairs);
    const mode = randInt(rng, 0, 1);
    if (mode === 0) {
      const c = gcd(a, bb);
      const o = numOpts([c, c * 2, a, bb, c + 1], rng);
      return {
        topic: "temel-kavramlar",
        difficulty: 2,
        q: b(
          `${a} ve ${bb} sayılarının en büyük ortak böleni (EBOB) kaçtır?`,
          `What is the greatest common divisor (GCD) of ${a} and ${bb}?`,
        ),
        options: o,
        correct: o.correct,
        explanation: b(
          `EBOB(${a}, ${bb}) = ${c}.`,
          `GCD(${a}, ${bb}) = ${c}.`,
        ),
      };
    } else {
      const c = (a * bb) / gcd(a, bb);
      const o = numOpts([c, c / 2, c * 2, a + bb, c - 1], rng);
      return {
        topic: "temel-kavramlar",
        difficulty: 3,
        q: b(
          `${a} ve ${bb} sayılarının en küçük ortak katı (EKOK) kaçtır?`,
          `What is the least common multiple (LCM) of ${a} and ${bb}?`,
        ),
        options: o,
        correct: o.correct,
        explanation: b(
          `EKOK = (${a} × ${bb}) / EBOB = ${c}.`,
          `LCM = (${a} × ${bb}) / GCD = ${c}.`,
        ),
      };
    }
  },
  // remainder
  (i) => {
    const rng = mulberry32(1700 + i);
    const d = randInt(rng, 4, 9);
    const r = randInt(rng, 1, d - 1);
    const num = d * randInt(rng, 3, 10) + r;
    const k = randInt(rng, 2, 3);
    const c = (num * k) % d;
    const o = numOpts([c, (c + 1) % d, (c + 2) % d, (c + d - 1) % d, (c + 3) % d], rng);
    return {
      topic: "temel-kavramlar",
      difficulty: 3,
      q: b(
        `N sayısı ${d} ile bölündüğünde ${r} kalıyor. 3N sayısının ${d} ile bölümünden kalan kaçtır? (N=${num})`,
        `A number N leaves remainder ${r} when divided by ${d}. What is the remainder when 3N is divided by ${d}? (N=${num})`,
      ),
      options: o,
      correct: o.correct,
      explanation: b(
        `${num} × 3 = ${num * 3}; ${d} ile bölümünden kalan ${c} dir.`,
        `${num} × 3 = ${num * 3}; remainder upon division by ${d} is ${c}.`,
      ),
    };
  },
  // compare fractions / decimals
  (i) => {
    const rng = mulberry32(1800 + i);
    const fracs: [number, string][] = [
      [1 / 2, "1/2"],
      [1 / 3, "1/3"],
      [2 / 3, "2/3"],
      [3 / 4, "3/4"],
      [1 / 4, "1/4"],
      [2 / 5, "2/5"],
    ];
    const pick = shuffle(fracs, rng).slice(0, 4);
    const max = pick.reduce((m, f) => (f[0] > m[0] ? f : m));
    const o = strOpts(max[1], pick.filter((f) => f[1] !== max[1]).map((f) => f[1]), rng);
    return {
      topic: "kesir-ondalik",
      difficulty: 2,
      q: b(
        `Aşağıdakilerden en büyük kesir hangisidir?`,
        `Which of the following fractions is the largest?`,
      ),
      options: o,
      correct: o.correct,
      explanation: b(
        `Ondalık karşılaştırmada en büyük ${max[1]} dir (${fmt(max[0])}).`,
        `In decimal comparison the largest is ${max[1]} (${fmt(max[0])}).`,
      ),
    };
  },
  // decimal rounding / operation
  (i) => {
    const rng = mulberry32(1900 + i);
    const x = randInt(rng, 10, 99) / 10;
    const y = randInt(rng, 10, 99) / 100;
    const c = Math.round((x + y) * 100) / 100;
    const o = numOpts([c, c + 0.1, c - 0.1, c + 1, c - 1], rng);
    return {
      topic: "kesir-ondalik",
      difficulty: 1,
      q: b(
        `${fmt(x)} + ${fmt(y)} işleminin sonucu kaçtır?`,
        `What is ${fmt(x)} + ${fmt(y)}?`,
      ),
      options: o,
      correct: o.correct,
      explanation: b(
        `Toplam = ${fmt(c)}.`,
        `The sum = ${fmt(c)}.`,
      ),
    };
  },
  // number of integers in interval (counting)
  (i) => {
    const rng = mulberry32(2000 + i);
    const a = randInt(rng, 5, 15);
    const bb = a + randInt(rng, 10, 25);
    const c = bb - a - 1;
    const o = numOpts([c, c + 1, c + 2, c - 1, bb - a], rng);
    return {
      topic: "temel-kavramlar",
      difficulty: 2,
      q: b(
        `${a} ve ${bb} arasındaki (uçlar hariç) tam sayı adedi kaçtır?`,
        `How many integers lie strictly between ${a} and ${bb}?`,
      ),
      options: o,
      correct: o.correct,
      explanation: b(
        `Aralıktaki tam sayı adedi ${bb} - ${a} - 1 = ${c}.`,
        `Count = ${bb} - ${a} - 1 = ${c}.`,
      ),
    };
  },
];

// ---------------- LESSON 2: Üslü/Köklü Sayılar ve İşlemler ----------------
const L2: Gen[] = [
  // simplify exponent
  (i) => {
    const rng = mulberry32(2100 + i);
    const a = randInt(rng, 2, 5);
    const m = randInt(rng, 2, 4);
    const n = randInt(rng, 1, 3);
    const p = randInt(rng, 1, 2);
    const c = a ** (m + n - p);
    const o = numOpts([c, a ** (m + n + p), a ** (m - n + p), a ** (m + n), a ** m], rng);
    return {
      topic: "uslu",
      difficulty: 2,
      q: b(
        `\\(${a}^{${m}} \\cdot ${a}^{${n}} : ${a}^{${p}}\\) işleminin sonucu kaçtır?`,
        `Evaluate \\(${a}^{${m}} \\cdot ${a}^{${n}} : ${a}^{${p}}\\).`,
      ),
      options: o,
      correct: o.correct,
      explanation: b(
        `Üsler toplanır/çıkarılır: \\(${a}^{${m}+${n}-${p}} = ${a}^{${m + n - p}} = ${c}\\).`,
        `Add/subtract exponents: \\(${a}^{${m}+${n}-${p}} = ${a}^{${m + n - p}} = ${c}\\).`,
      ),
    };
  },
  // exponential equation
  (i) => {
    const rng = mulberry32(2200 + i);
    const base = choice(rng, [2, 3, 4, 5]);
    const x = randInt(rng, 2, 5);
    const rhs = base ** x;
    const c = x;
    const o = numOpts([c, c + 1, c - 1, c + 2, 2 * c], rng);
    return {
      topic: "uslu",
      difficulty: 2,
      q: b(
        `\\(${base}^x = ${rhs}\\) denklemini sağlayan x kaçtır?`,
        `Solve \\(${base}^x = ${rhs}\\) for x.`,
      ),
      options: o,
      correct: o.correct,
      explanation: b(
        `\\(${base}^{${x}} = ${rhs}\\) olduğundan \\(x = ${x}\\).`,
        `Since \\(${base}^{${x}} = ${rhs}\\), we get \\(x = ${x}\\).`,
      ),
    };
  },
  // simplify radical
  (i) => {
    const rng = mulberry32(2300 + i);
    const a = randInt(rng, 2, 6);
    const k = randInt(rng, 2, 4);
    const inside = a * a * k;
    const c = a * Math.sqrt(k);
    const o = numOpts([c, Math.sqrt(inside), a * k, a + Math.sqrt(k), a * Math.sqrt(k) + 1], rng);
    return {
      topic: "koklu",
      difficulty: 2,
      q: b(
        `\\(\\sqrt{${inside}}\\) ifadesi aşağıdakilerden hangisine eşittir?`,
        `Which equals \\(\\sqrt{${inside}}\\)?`,
      ),
      options: o,
      correct: o.correct,
      explanation: b(
        `\\(\\sqrt{${a}^2 \\cdot ${k}} = ${a}\\sqrt{${k}}\\).`,
        `\\(\\sqrt{${a}^2 \\cdot ${k}} = ${a}\\sqrt{${k}}\\).`,
      ),
    };
  },
  // add radicals
  (i) => {
    const rng = mulberry32(2400 + i);
    const a = randInt(rng, 2, 5);
    const k = randInt(rng, 2, 6);
    const c = (a + 1) * Math.sqrt(k);
    const o = numOpts([c, (a - 1) * Math.sqrt(k), a * Math.sqrt(k), (a + 2) * Math.sqrt(k), Math.sqrt(k * (a * a + 1))], rng);
    return {
      topic: "koklu",
      difficulty: 2,
      q: b(
        `\\(${a}\\sqrt{${k}} + \\sqrt{${k}}\\) işleminin sonucu kaçtır?`,
        `What is \\(${a}\\sqrt{${k}} + \\sqrt{${k}}\\)?`,
      ),
      options: o,
      correct: o.correct,
      explanation: b(
        `Ortak çarpan \\(\\sqrt{${k}}\\): \\((${a}+1)\\sqrt{${k}}\\).`,
        `Common factor \\(\\sqrt{${k}}\\): \\((${a}+1)\\sqrt{${k}}\\).`,
      ),
    };
  },
  // absolute value equation solutions sum
  (i) => {
    const rng = mulberry32(2500 + i);
    const a = randInt(rng, 2, 9);
    const bb = randInt(rng, 1, 8);
    const c = 2 * a; // solutions a+b and a-b sum to 2a
    const o = numOpts([c, 2 * bb, a + bb, a - bb, 0], rng);
    return {
      topic: "mutlak",
      difficulty: 3,
      q: b(
        `\\(|x - ${a}| = ${bb}\\) denklemesinin köklerinin toplamı kaçtır?`,
        `What is the sum of the roots of \\(|x - ${a}| = ${bb}\\)?`,
      ),
      options: o,
      correct: o.correct,
      explanation: b(
        `Kökler \\(${a}+${bb}\\) ve \\(${a}-${bb}\\); toplam \\(${c}\\).`,
        `Roots are \\(${a}+${bb}\\) and \\(${a}-${bb}\\); sum = ${c}.`,
      ),
    };
  },
  // absolute value of expression
  (i) => {
    const rng = mulberry32(2600 + i);
    const a = randInt(rng, 3, 9);
    const bb = randInt(rng, 1, a - 1);
    const c = a - bb;
    const o = numOpts([c, bb - a, a + bb, a * bb, Math.abs(a + bb)], rng);
    return {
      topic: "mutlak",
      difficulty: 2,
      q: b(
        `\\(|${a} - ${bb}|\\) değeri kaçtır?`,
        `What is \\(|${a} - ${bb}|\\)?`,
      ),
      options: o,
      correct: o.correct,
      explanation: b(
        `\\(|${a}-${bb}| = ${c}\\).`,
        `\\(|${a}-${bb}| = ${c}\\).`,
      ),
    };
  },
  // factoring difference of squares
  (i) => {
    const rng = mulberry32(2700 + i);
    const a = randInt(rng, 2, 9);
    const sq = a * a;
    const correct = `x + ${a}`;
    const o = strOpts(
      correct,
      [`x - ${a}`, `x + ${a + 1}`, `${a}`, `x - ${a - 1}`],
      rng,
    );
    return {
      topic: "faktorizasyon",
      difficulty: 2,
      q: b(
        `\\(x^2 - ${sq}\\) ifadesinin çarpanlarından biri aşağıdakilerden hangisidir?`,
        `Which is a factor of \\(x^2 - ${sq}\\)?`,
      ),
      options: o,
      correct: o.correct,
      explanation: b(
        `\\(x^2 - ${sq} = (x-${a})(x+${a})\\); çarpanlardan biri \\(x+${a}\\).`,
        `\\(x^2 - ${sq} = (x-${a})(x+${a})\\); one factor is \\(x+${a}\\).`,
      ),
    };
  },
  // identity expansion coefficient
  (i) => {
    const rng = mulberry32(2800 + i);
    const a = randInt(rng, 2, 6);
    const bb = randInt(rng, 2, 6);
    const c = 2 * a * bb; // coefficient of x in (x+a)(x+b) = a+b? wait expand
    // (x+a)(x+b)=x^2+(a+b)x+ab -> coefficient a+b. Let's use that.
    const coef = a + bb;
    const o = numOpts([coef, a * bb, a - bb, a * bb * 2, coef + 1], rng);
    return {
      topic: "ozdeslik",
      difficulty: 3,
      q: b(
        `\\((x + ${a})(x + ${bb}) = x^2 + ?x + ${a * bb}\\) ifadesinde ? yerine kaç yazılır?`,
        `In \\((x + ${a})(x + ${bb}) = x^2 + ?x + ${a * bb}\\), what is ?`,
      ),
      options: o,
      correct: o.correct,
      explanation: b(
        `Açılım: \\(x^2 + (${a}+${bb})x + ${a * bb}\\); katsayı ${coef}.`,
        `Expansion: \\(x^2 + (${a}+${bb})x + ${a * bb}\\); coefficient = ${coef}.`,
      ),
    };
  },
  // difference of squares simplification
  (i) => {
    const rng = mulberry32(2900 + i);
    const a = randInt(rng, 3, 12);
    const bb = randInt(rng, 1, a - 1);
    const c = a + bb;
    const o = numOpts([c, a - bb, a * bb, a * a - bb, a + 2 * bb], rng);
    return {
      topic: "ozdeslik",
      difficulty: 2,
      q: b(
        `\\(\\dfrac{${a}^2 - ${bb}^2}{${a} - ${bb}}\\) işleminin sonucu kaçtır?`,
        `Evaluate \\(\\dfrac{${a}^2 - ${bb}^2}{${a} - ${bb}}\\).`,
      ),
      options: o,
      correct: o.correct,
      explanation: b(
        `\\(\\dfrac{(a-b)(a+b)}{a-b} = a+b = ${c}\\).`,
        `\\(\\dfrac{(a-b)(a+b)}{a-b} = a+b = ${c}\\).`,
      ),
    };
  },
  // mixed exponent/root harder
  (i) => {
    const rng = mulberry32(3000 + i);
    const a = randInt(rng, 2, 4);
    const n = randInt(rng, 2, 3);
    const c = a ** n;
    const o = numOpts([c, a ** (n + 1), (a + 1) ** n, a * n, a ** (2 * n)], rng);
    return {
      topic: "uslu",
      difficulty: 3,
      q: b(
        `\\(\\sqrt{${a}^{${2 * n}}}\\) değeri kaçtır?`,
        `What is \\(\\sqrt{${a}^{${2 * n}}}\\)?`,
      ),
      options: o,
      correct: o.correct,
      explanation: b(
        `\\(\\sqrt{${a}^{${2 * n}}} = ${a}^{${n}} = ${c}\\).`,
        `\\(\\sqrt{${a}^{${2 * n}}} = ${a}^{${n}} = ${c}\\).`,
      ),
    };
  },
];

// ---------------- LESSON 3: Cebir (Algebra) ----------------
const L3: Gen[] = [
  // linear equation
  (i) => {
    const rng = mulberry32(3100 + i);
    const a = randInt(rng, 2, 9);
    const x = randInt(rng, 1, 9);
    const bb = randInt(rng, 1, 20);
    const c = a * x + bb;
    const o = numOpts([x, x + 1, x - 1, x + 2, 2 * x], rng);
    return {
      topic: "denklem",
      difficulty: 1,
      q: b(
        `\\(${a}x + ${b} = ${c}\\) denklemini sağlayan x kaçtır?`,
        `Solve \\(${a}x + ${b} = ${c}\\).`,
      ),
      options: o,
      correct: o.correct,
      explanation: b(
        `\\(${a}x = ${c - bb} \\Rightarrow x = ${x}\\).`,
        `\\(${a}x = ${c - bb} \\Rightarrow x = ${x}\\).`,
      ),
    };
  },
  // system of equations
  (i) => {
    const rng = mulberry32(3200 + i);
    const x = randInt(rng, 1, 6);
    const y = randInt(rng, 1, 6);
    const a = randInt(rng, 2, 4);
    const c1 = x + y;
    const c2 = a * x + y;
    const o = numOpts([x, x + 1, y, x - 1, y + 1], rng);
    return {
      topic: "denklem",
      difficulty: 3,
      q: b(
        `\\(\\begin{cases} x + y = ${c1} \\\\ ${a}x + y = ${c2} \\end{cases}\\) sisteminde x kaçtır?`,
        `In \\(\\begin{cases} x + y = ${c1} \\\\ ${a}x + y = ${c2} \\end{cases}\\), find x.`,
      ),
      options: o,
      correct: o.correct,
      explanation: b(
        `İkinci denklemden birinciyi çıkar: \\((${a}-1)x = ${c2 - c1}\\) → \\(x = ${x}\\).`,
        `Subtract: \\((${a}-1)x = ${c2 - c1}\\) → \\(x = ${x}\\).`,
      ),
    };
  },
  // quadratic roots sum
  (i) => {
    const rng = mulberry32(3300 + i);
    const r1 = randInt(rng, 1, 7);
    const r2 = randInt(rng, 1, 7);
    const sum = r1 + r2;
    const prod = r1 * r2;
    const o = numOpts([sum, prod, sum - prod, prod - sum, 2 * sum], rng);
    return {
      topic: "ikinci-derece",
      difficulty: 3,
      q: b(
        `Kökleri ${r1} ve ${r2} olan ikinci derece denklemin kökler toplamı kaçtır?`,
        `For a quadratic with roots ${r1} and ${r2}, what is the sum of roots?`,
      ),
      options: o,
      correct: o.correct,
      explanation: b(
        `Kökler toplamı \\(${r1}+${r2} = ${sum}\\).`,
        `Sum of roots = \\(${r1}+${r2} = ${sum}\\).`,
      ),
    };
  },
  // quadratic solve
  (i) => {
    const rng = mulberry32(3400 + i);
    const r = randInt(rng, 2, 9);
    const c = -(r * r);
    const o = numOpts([r, -r, 2 * r, r * r, r + 1], rng);
    return {
      topic: "ikinci-derece",
      difficulty: 2,
      q: b(
        `\\(x^2 ${c >= 0 ? "+" : "-"} ${Math.abs(c)} = 0\\) denkleminin pozitif kökü kaçtır?`,
        `What is the positive root of \\(x^2 ${c >= 0 ? "+" : "-"} ${Math.abs(c)} = 0\\)?`,
      ),
      options: o,
      correct: o.correct,
      explanation: b(
        `\\(x^2 = ${r * r}\\) → \\(x = ${r}\\) (pozitif kök).`,
        `\\(x^2 = ${r * r}\\) → \\(x = ${r}\\) (positive root).`,
      ),
    };
  },
  // linear inequality integer solutions count
  (i) => {
    const rng = mulberry32(3500 + i);
    const a = randInt(rng, 2, 5);
    const lo = randInt(rng, 0, 3);
    const hi = lo + randInt(rng, 4, 8);
    const c = hi - lo; // integers strictly between? use <=
    const o = numOpts([c, c + 1, c - 1, c + 2, 2 * c], rng);
    return {
      topic: "esitsizlik",
      difficulty: 3,
      q: b(
        `\\(${lo} \\le ${a}x \\le ${a * hi}\\) eşitsizliğini sağlayan kaç farklı tam sayı x vardır?`,
        `How many integer values of x satisfy \\(${lo} \\le ${a}x \\le ${a * hi}\\)?`,
      ),
      options: o,
      correct: o.correct,
      explanation: b(
        `\\(${lo}/${a} \\le x \\le ${hi}\\); tam sayılar ${lo}..${hi} arası ${c} adet.`,
        `\\(${lo}/${a} \\le x \\le ${hi}\\); integers from ${lo} to ${hi}: ${c} values.`,
      ),
    };
  },
  // polynomial value
  (i) => {
    const rng = mulberry32(3600 + i);
    const a = randInt(rng, 1, 4);
    const bb = randInt(rng, 1, 9);
    const x = randInt(rng, 1, 4);
    const c = a * x * x + bb;
    const o = numOpts([c, a * x + bb, a * x * x, c + 1, c - 1], rng);
    return {
      topic: "polinom",
      difficulty: 2,
      q: b(
        `\\(P(x) = ${a}x^2 + ${bb}\\) ise \\(P(${x})\\) değeri kaçtır?`,
        `If \\(P(x) = ${a}x^2 + ${bb}\\), what is \\(P(${x})\\)?`,
      ),
      options: o,
      correct: o.correct,
      explanation: b(
        `\\(P(${x}) = ${a}\\cdot ${x}^2 + ${bb} = ${c}\\).`,
        `\\(P(${x}) = ${a}\\cdot ${x}^2 + ${bb} = ${c}\\).`,
      ),
    };
  },
  // function composition
  (i) => {
    const rng = mulberry32(3700 + i);
    const a = randInt(rng, 2, 4);
    const x = randInt(rng, 1, 5);
    const c = a * x; // f(f(x)) where f(t)=a*t? then f(x)=a x, f(f(x))=a^2 x
    const c2 = a * a * x;
    const o = numOpts([c2, c, a + x, a * x * x, c + 1], rng);
    return {
      topic: "fonksiyon",
      difficulty: 3,
      q: b(
        `\\(f(x) = ${a}x\\) ise \\(f(f(${x}))\\) değeri kaçtır?`,
        `If \\(f(x) = ${a}x\\), what is \\(f(f(${x}))\\)?`,
      ),
      options: o,
      correct: o.correct,
      explanation: b(
        `\\(f(${x}) = ${a * x}\\), \\(f(f(${x})) = ${a}\\cdot ${a * x} = ${c2}\\).`,
        `\\(f(${x}) = ${a * x}\\), then \\(f(f(${x})) = ${a}\\cdot ${a * x} = ${c2}\\).`,
      ),
    };
  },
  // function find x
  (i) => {
    const rng = mulberry32(3800 + i);
    const a = randInt(rng, 2, 5);
    const bb = randInt(rng, 1, 9);
    const k = randInt(rng, 5, 25);
    const x = (k - bb) / a;
    const o = numOpts([x, x + 1, x - 1, k, bb], rng);
    return {
      topic: "fonksiyon",
      difficulty: 2,
      q: b(
        `\\(f(x) = ${a}x + ${bb}\\) ve \\(f(x) = ${k}\\) ise x kaçtır?`,
        `If \\(f(x) = ${a}x + ${bb}\\) and \\(f(x) = ${k}\\), find x.`,
      ),
      options: o,
      correct: o.correct,
      explanation: b(
        `\\(${a}x + ${bb} = ${k} \\Rightarrow x = ${x}\\).`,
        `\\(${a}x + ${bb} = ${k} \\Rightarrow x = ${x}\\).`,
      ),
    };
  },
  // discriminant
  (i) => {
    const rng = mulberry32(3900 + i);
    const bcoef = randInt(rng, 3, 9);
    const ccoef = randInt(rng, 1, 9);
    const d = bcoef * bcoef - 4 * ccoef;
    const o = numOpts([d, d + 4, bcoef * bcoef, 2 * d, d - 4], rng);
    return {
      topic: "ikinci-derece",
      difficulty: 4,
      q: b(
        `\\(x^2 - ${bcoef}x + ${ccoef} = 0\\) denkleminin diskriminantı (Δ) kaçtır?`,
        `What is the discriminant (Δ) of \\(x^2 - ${bcoef}x + ${ccoef} = 0\\)?`,
      ),
      options: o,
      correct: o.correct,
      explanation: b(
        `\\(Δ = ${bcoef}^2 - 4\\cdot${ccoef} = ${d}\\).`,
        `\\(Δ = ${bcoef}^2 - 4\\cdot${ccoef} = ${d}\\).`,
      ),
    };
  },
  // harder word equation (two numbers)
  (i) => {
    const rng = mulberry32(4000 + i);
    const s = randInt(rng, 10, 25);
    const d = randInt(rng, 2, 8);
    const big = (s + d) / 2;
    const small = (s - d) / 2;
    const c = big;
    const o = numOpts([c, small, s, d, big + 1], rng);
    return {
      topic: "denklem",
      difficulty: 3,
      q: b(
        `İki sayının toplamı ${s}, farkı ${d} ise büyük sayı kaçtır?`,
        `Two numbers sum to ${s} and differ by ${d}. What is the larger number?`,
      ),
      options: o,
      correct: o.correct,
      explanation: b(
        `Büyük sayı = (${s} + ${d}) / 2 = ${c}.`,
        `Larger number = (${s} + ${d}) / 2 = ${c}.`,
      ),
    };
  },
];

// ---------------- LESSON 4: Oran-Orantı ve Mantık ----------------
const L4: Gen[] = [
  // ratio split
  (i) => {
    const rng = mulberry32(4100 + i);
    const ra = randInt(rng, 2, 5);
    const rb = randInt(rng, 2, 5);
    const total = (ra + rb) * randInt(rng, 3, 10);
    const c = (ra / (ra + rb)) * total;
    const o = numOpts([c, (rb / (ra + rb)) * total, total / ra, total / (ra + rb), c + ra], rng);
    return {
      topic: "oran",
      difficulty: 2,
      q: b(
        `Bir miktar \\(${ra}:${rb}\\) oranında iki parçaya ayrılıyor. Toplam ${total} ise büyük parça kaçtır?`,
        `An amount is split in the ratio \\(${ra}:${rb}\\). If the total is ${total}, what is the larger part?`,
      ),
      options: o,
      correct: o.correct,
      explanation: b(
        `Büyük parça = \\(\\frac{${ra}}{${ra}+${rb}}\\cdot ${total} = ${fmt(c)}\\).`,
        `Larger part = \\(\\frac{${ra}}{${ra}+${rb}}\\cdot ${total} = ${fmt(c)}\\).`,
      ),
    };
  },
  // inverse proportion
  (i) => {
    const rng = mulberry32(4200 + i);
    const a = randInt(rng, 2, 6);
    const ta = randInt(rng, 3, 10);
    const bb = a + randInt(rng, 1, 4);
    const c = (a * ta) / bb;
    const o = numOpts([c, (bb * ta) / a, ta / a, ta * bb, c + 1], rng);
    return {
      topic: "oran",
      difficulty: 3,
      q: b(
        `${a} işçi bir işi ${ta} günde bitiriyor. ${bb} işçi aynı işi kaç günde bitirir? (ters orantı)`,
        `${a} workers finish a job in ${ta} days. In how many days do ${bb} workers finish it? (inverse proportion)`,
      ),
      options: o,
      correct: o.correct,
      explanation: b(
        `Ters orantı: \\(${a}\\cdot ${ta} = ${bb}\\cdot x\\) → \\(x = ${fmt(c)}\\).`,
        `Inverse: \\(${a}\\cdot ${ta} = ${bb}\\cdot x\\) → \\(x = ${fmt(c)}\\).`,
      ),
    };
  },
  // percentage of (clean integer base so p% is an integer)
  (i) => {
    const rng = mulberry32(4300 + i);
    const p = choice(rng, [20, 25, 30, 40, 50, 75]);
    const step = 100 / gcd(p, 100);
    const bb = step * randInt(rng, 2, 12);
    const cc = (p / 100) * bb;
    const o = numOpts([cc, bb - cc, cc + 1, cc + step, cc * 2], rng);
    return {
      topic: "yuzde",
      difficulty: 2,
      q: b(
        `\\(${bb}\\) sayısının \\(%${p}\\) si kaçtır?`,
        `What is \\(%${p}\\) of \\(${bb}\\)?`,
      ),
      options: o,
      correct: o.correct,
      explanation: b(
        `\\(\\frac{${p}}{100} \\cdot ${bb} = ${fmt(cc)}\\).`,
        `\\(\\frac{${p}}{100} \\cdot ${bb} = ${fmt(cc)}\\).`,
      ),
    };
  },
  // percentage increase
  (i) => {
    const rng = mulberry32(4400 + i);
    const old = randInt(rng, 50, 200);
    const pct = choice(rng, [10, 20, 25, 50]);
    const c = old + (pct / 100) * old;
    const o = numOpts([c, old - (pct / 100) * old, old * (pct / 100), c + 1, old], rng);
    return {
      topic: "yuzde",
      difficulty: 2,
      q: b(
        `Bir sayı ${old} iken \\(%${pct}\\) artırılırsa yeni değer kaç olur?`,
        `A number ${old} is increased by \\(%${pct}\\). What is the new value?`,
      ),
      options: o,
      correct: o.correct,
      explanation: b(
        `Yeni değer = \\(${old} + ${pct}\\% = ${fmt(c)}\\).`,
        `New value = \\(${old} + ${pct}\\% = ${fmt(c)}\\).`,
      ),
    };
  },
  // age problem
  (i) => {
    const rng = mulberry32(4500 + i);
    const now = randInt(rng, 20, 40);
    const y = randInt(rng, 5, 15);
    const child = randInt(rng, 5, 15);
    // father now = now, child = child; in y years ratio? compute
    const fr = now + y;
    const cr = child + y;
    const c = fr / cr;
    const o = numOpts([c, now / child, (now) / (child + y), (now + y) / child, c + 1], rng);
    return {
      topic: "problem",
      difficulty: 3,
      q: b(
        `Babanın yaşı ${now}, çocuğun yaşı ${child}. ${y} yıl sonra yaşlarının oranı kaçtır?`,
        `Father is ${now}, child is ${child}. What will be the ratio of their ages in ${y} years?`,
      ),
      options: o,
      correct: o.correct,
      explanation: b(
        `${y} yıl sonra ${now + y} / ${child + y} = ${fmt(c)}.`,
        `In ${y} years: ${now + y} / ${child + y} = ${fmt(c)}.`,
      ),
    };
  },
  // work problem
  (i) => {
    const rng = mulberry32(4600 + i);
    const a = randInt(rng, 2, 5);
    const bb = randInt(rng, 3, 7);
    const c = (a * bb) / (a + bb);
    const o = numOpts([c, a + bb, (a + bb) / 2, a * bb, c + 1], rng);
    return {
      topic: "problem",
      difficulty: 3,
      q: b(
        `A bir işi ${a} günde, B aynı işi ${bb} günde bitiriyor. Birlikte kaç günde bitirirler?`,
        `A finishes a job in ${a} days, B in ${bb} days. Together, in how many days?`,
      ),
      options: o,
      correct: o.correct,
      explanation: b(
        `\\(\\frac{1}{${a}} + \\frac{1}{${bb}} = \\frac{1}{x}\\) → \\(x = \\frac{${a}\\cdot${bb}}{${a}+${bb}} = ${fmt(c)}\\).`,
        `\\(\\frac{1}{${a}} + \\frac{1}{${bb}} = \\frac{1}{x}\\) → \\(x = \\frac{${a}\\cdot${bb}}{${a}+${bb}} = ${fmt(c)}\\).`,
      ),
    };
  },
  // speed problem
  (i) => {
    const rng = mulberry32(4700 + i);
    const v = randInt(rng, 40, 90);
    const t = randInt(rng, 2, 6);
    const c = v * t;
    const o = numOpts([c, v + t, v / t, c + v, c - t], rng);
    return {
      topic: "problem",
      difficulty: 2,
      q: b(
        `Bir araç ${v} km/saat hızla ${t} saat yol alırsa kaç km gider?`,
        `A vehicle travels at ${v} km/h for ${t} hours. How many km does it cover?`,
      ),
      options: o,
      correct: o.correct,
      explanation: b(
        `Yol = hız × süre = \\(${v} \\cdot ${t} = ${c}\\) km.`,
        `Distance = speed × time = \\(${v} \\cdot ${t} = ${c}\\) km.`,
      ),
    };
  },
  // mixture / discount
  (i) => {
    const rng = mulberry32(4800 + i);
    const price = randInt(rng, 100, 500);
    const disc = choice(rng, [10, 20, 25, 30]);
    const c = price - (disc / 100) * price;
    const o = numOpts([c, price + (disc / 100) * price, price * (disc / 100), c - 1, price], rng);
    return {
      topic: "problem",
      difficulty: 2,
      q: b(
        `Fiyatı ${price} TL olan bir ürüne \\(%${disc}\\) indirim yapılırsa yeni fiyat kaç TL olur?`,
        `A product priced at ${price} TL gets a \\(%${disc}\\) discount. What is the new price?`,
      ),
      options: o,
      correct: o.correct,
      explanation: b(
        `Yeni fiyat = \\(${price} - ${disc}\\% = ${fmt(c)}\\) TL.`,
        `New price = \\(${price} - ${disc}\\% = ${fmt(c)}\\) TL.`,
      ),
    };
  },
  // sequence pattern
  (i) => {
    const rng = mulberry32(4900 + i);
    const a1 = randInt(rng, 2, 6);
    const d = randInt(rng, 2, 6);
    const n = randInt(rng, 5, 8);
    const c = a1 + (n - 1) * d;
    const o = numOpts([c, a1 + n * d, c - d, a1 * d, c + 1], rng);
    return {
      topic: "mantik",
      difficulty: 2,
      q: b(
        `\\(${a1}, ${a1 + d}, ${a1 + 2 * d}, ...\\) aritmetik dizisinin ${n}. terimi kaçtır?`,
        `What is the ${n}-th term of the arithmetic sequence \\(${a1}, ${a1 + d}, ${a1 + 2 * d}, ...\\)?`,
      ),
      options: o,
      correct: o.correct,
      explanation: b(
        `\\(a_${n} = ${a1} + (${n}-1)\\cdot ${d} = ${c}\\).`,
        `\\(a_${n} = ${a1} + (${n}-1)\\cdot ${d} = ${c}\\).`,
      ),
    };
  },
  // number logic (units digit)
  (i) => {
    const rng = mulberry32(5000 + i);
    const a = randInt(rng, 2, 9);
    const n = randInt(rng, 2, 4);
    const c = (a ** n) % 10;
    const o = numOpts([c, (a * n) % 10, (a + n) % 10, a % 10, (a ** (n + 1)) % 10], rng);
    return {
      topic: "mantik",
      difficulty: 4,
      q: b(
        `\\(${a}^{${n}}\\) ifadesinin birler basamağı kaçtır?`,
        `What is the units digit of \\(${a}^{${n}}\\)?`,
      ),
      options: o,
      correct: o.correct,
      explanation: b(
        `\\(${a}^{${n}} = ${a ** n}\\), birler basamağı ${c}.`,
        `\\(${a}^{${n}} = ${a ** n}\\), units digit = ${c}.`,
      ),
    };
  },
];

export const LESSON_GENERATORS: Record<string, Gen[]> = {
  "temel-kavramlar": L1,
  "uslu-koklu": L2,
  "cebir": L3,
  "oran-mantik": L4,
};

export const LESSON_SLUGS = [
  "temel-kavramlar",
  "uslu-koklu",
  "cebir",
  "oran-mantik",
] as const;
