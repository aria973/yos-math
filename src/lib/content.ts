import type { Bilingual } from "./types";

export type LessonMeta = {
  slug: string;
  title: Bilingual;
  subtitle: Bilingual;
  description: Bilingual;
  color: string;
  icon: string;
  topics: Bilingual[];
};

export const LESSON_META: LessonMeta[] = [
  {
    slug: "temel-kavramlar",
    title: { tr: "Temel Kavramlar & Sayılar", en: "Basic Concepts & Numbers" },
    subtitle: {
      tr: "Sayı kümeleri, tam sayılar, kesir ve ondalık sayılar",
      en: "Number sets, integers, fractions and decimals",
    },
    description: {
      tr: "Ardışık sayılar, çift-tek, bölünebilme, asal sayılar, rakam problemleri, EBOB-EKOK, kalan, kesir ve ondalık işlemleri.",
      en: "Consecutive numbers, odd-even, divisibility, primes, digit problems, GCD-LCM, remainders, fraction and decimal operations.",
    },
    color: "#2563eb",
    icon: "🔢",
    topics: [
      { tr: "Temel Kavramlar", en: "Basic Concepts" },
      { tr: "Tam Sayılar", en: "Integers" },
      { tr: "Kesir & Ondalık", en: "Fractions & Decimals" },
    ],
  },
  {
    slug: "uslu-koklu",
    title: { tr: "Üslü/Köklü Sayılar ve İşlemler", en: "Exponents, Roots & Operations" },
    subtitle: {
      tr: "Üslü sayılar, köklü sayılar, mutlak değer, çarpanlara ayırma, özdeşlikler",
      en: "Powers, radicals, absolute value, factoring, identities",
    },
    description: {
      tr: "Üs ve kök yasaları, mutlak değer denklemleri, çarpanlara ayırma,özdeşlik açılımları ve karmaşık işlemler.",
      en: "Exponent and radical laws, absolute value equations, factoring, identity expansions and combined operations.",
    },
    color: "#7c3aed",
    icon: "√",
    topics: [
      { tr: "Üslü Sayılar", en: "Exponents" },
      { tr: "Köklü Sayılar", en: "Roots" },
      { tr: "Mutlak Değer", en: "Absolute Value" },
      { tr: "Çarpanlara Ayırma", en: "Factoring" },
      { tr: "Özdeşlikler", en: "Identities" },
    ],
  },
  {
    slug: "cebir",
    title: { tr: "Cebir (Denklemler & Fonksiyonlar)", en: "Algebra (Equations & Functions)" },
    subtitle: {
      tr: "Birinci ve ikinci derece denklemler, eşitsizlikler, polinomlar, fonksiyonlar",
      en: "Linear and quadratic equations, inequalities, polynomials, functions",
    },
    description: {
      tr: "Doğrusal denklem ve sistemler, ikinci derece denklemler, eşitsizlikler, polinom ve fonksiyon değerleri.",
      en: "Linear equations and systems, quadratic equations, inequalities, polynomial and function values.",
    },
    color: "#059669",
    icon: "x²",
    topics: [
      { tr: "Denklemler", en: "Equations" },
      { tr: "İkinci Derece", en: "Quadratic" },
      { tr: "Eşitsizlikler", en: "Inequalities" },
      { tr: "Polinomlar", en: "Polynomials" },
      { tr: "Fonksiyonlar", en: "Functions" },
    ],
  },
  {
    slug: "oran-mantik",
    title: { tr: "Oran-Orantı ve Mantık", en: "Ratio, Proportion & Logic" },
    subtitle: {
      tr: "Oran-orantı, yüzdeler ve problem çözme (yaş, iş, hız)",
      en: "Ratio-proportion, percentages and problem solving (age, work, speed)",
    },
    description: {
      tr: "Doğru ve ters orantı, yüzde problemleri, yaş-iş-hız problemleri, mantık ve diziler.",
      en: "Direct and inverse proportion, percentage problems, age-work-speed problems, logic and sequences.",
    },
    color: "#d97706",
    icon: "⚖️",
    topics: [
      { tr: "Oran-Orantı", en: "Ratio-Proportion" },
      { tr: "Yüzdeler", en: "Percentages" },
      { tr: "Problemler", en: "Word Problems" },
      { tr: "Mantık & Diziler", en: "Logic & Sequences" },
    ],
  },
];

export type FormulaMeta = {
  lessonSlug: string;
  title: Bilingual;
  latex: string;
  note: Bilingual;
};

export const FORMULA_META: FormulaMeta[] = [
  // Lesson 1
  {
    lessonSlug: "temel-kavramlar",
    title: { tr: "Ardışık Tam Sayıların Toplamı", en: "Sum of Consecutive Integers" },
    latex: "S = \\frac{n(a_1 + a_n)}{2} = n\\cdot a_1 + \\frac{n(n-1)}{2}",
    note: {
      tr: "n tane ardışık tam sayının toplamı; a₁ ilk, aₙ son terim.",
      en: "Sum of n consecutive integers; a₁ first, aₙ last term.",
    },
  },
  {
    lessonSlug: "temel-kavramlar",
    title: { tr: "EBOB (GCD)", en: "Greatest Common Divisor" },
    latex: "\\text{EBOB}(a,b) = \\max\\{ d : d\\mid a \\text{ ve } d\\mid b \\}",
    note: { tr: "İki sayının ortak bölenlerinin en büyüğü.", en: "Largest common divisor of two numbers." },
  },
  {
    lessonSlug: "temel-kavramlar",
    title: { tr: "EKOK (LCM)", en: "Least Common Multiple" },
    latex: "\\text{EKOK}(a,b) = \\frac{a\\cdot b}{\\text{EBOB}(a,b)}",
    note: { tr: "İki sayının en küçük ortak katı.", en: "Smallest common multiple of two numbers." },
  },
  {
    lessonSlug: "temel-kavramlar",
    title: { tr: "Bölme ve Kalan", en: "Division and Remainder" },
    latex: "a = b\\cdot q + r,\\quad 0 \\le r < b",
    note: { tr: "Her tam sayı bölümü bölen×bölüm + kalan şeklindedir.", en: "Any division is divisor×quotient + remainder." },
  },
  {
    lessonSlug: "temel-kavramlar",
    title: { tr: "Asal Sayı", en: "Prime Number" },
    latex: "\\text{Asal } p : p>1 \\text{ ve yalnız } 1,p \\text{ böler}",
    note: { tr: "Yalnız 1 ve kendisine bölünen 1'den büyük tam sayı.", en: "Integer >1 divisible only by 1 and itself." },
  },
  {
    lessonSlug: "temel-kavramlar",
    title: { tr: "Kesir－Ondalık Çevirme", en: "Fraction–Decimal Conversion" },
    latex: "\\frac{a}{b} = a \\div b",
    note: { tr: "Kesri ondalığa çevirmek için payı paydaya böl.", en: "Divide numerator by denominator for decimal." },
  },
  {
    lessonSlug: "temel-kavramlar",
    title: { tr: "İki Basamaklı Sayı", en: "Two-Digit Number" },
    latex: "\\overline{ab} = 10a + b",
    note: { tr: "ab iki basamaklı sayı = 10a + b; tersi 10b + a.", en: "Two-digit number ab = 10a + b; reversal 10b + a." },
  },
  // Lesson 2
  {
    lessonSlug: "uslu-koklu",
    title: { tr: "Üs Yasaları", en: "Exponent Laws" },
    latex: "a^m\\cdot a^n = a^{m+n},\\quad \\frac{a^m}{a^n}=a^{m-n},\\quad (a^m)^n=a^{mn}",
    note: { tr: "Tabanlar eşitse üsler toplanır/çıkarılır.", en: "Same base: add/subtract exponents." },
  },
  {
    lessonSlug: "uslu-koklu",
    title: { tr: "Sıfır ve Bir Üssü", en: "Zero and One Exponents" },
    latex: "a^0 = 1,\\quad a^1 = a,\\quad a^{-n}=\\frac{1}{a^n}",
    note: { tr: "Sıfır üssü 1'dir; negatif üs tersini alır.", en: "Zero power is 1; negative exponent is reciprocal." },
  },
  {
    lessonSlug: "uslu-koklu",
    title: { tr: "Kök Özellikleri", en: "Radical Properties" },
    latex: "\\sqrt{a}\\cdot\\sqrt{b}=\\sqrt{ab},\\quad \\sqrt{a^2}=|a|",
    note: { tr: "Karekök çarpımı ve mutlak değer.", en: "Product of roots and absolute value." },
  },
  {
    lessonSlug: "uslu-koklu",
    title: { tr: "Kökten Üsse", en: "Root to Power" },
    latex: "\\sqrt[n]{a^m} = a^{m/n}",
    note: { tr: "n. kök, üs olarak m/n yazılır.", en: "n-th root is exponent m/n." },
  },
  {
    lessonSlug: "uslu-koklu",
    title: { tr: "Mutlak Değer", en: "Absolute Value" },
    latex: "|x| = \\begin{cases} x,& x\\ge 0 \\\\ -x,& x<0 \\end{cases}",
    note: { tr: "Sayının işaretsiz uzaklığı.", en: "Non-negative distance from zero." },
  },
  {
    lessonSlug: "uslu-koklu",
    title: { tr: "Mutlak Değer Denklemi", en: "Absolute Value Equation" },
    latex: "|x-a|=b \\Rightarrow x = a\\pm b",
    note: { tr: "Kökler a+b ve a−b; toplamları 2a.", en: "Roots a+b and a−b; their sum is 2a." },
  },
  {
    lessonSlug: "uslu-koklu",
    title: { tr: "Farkların Karesi (Özdeşlik)", en: "Difference of Squares" },
    latex: "a^2 - b^2 = (a-b)(a+b)",
    note: { tr: "En sık kullanılan çarpanlara ayırma.", en: "Most common factoring identity." },
  },
  {
    lessonSlug: "uslu-koklu",
    title: { tr: "İki Terimli Kare", en: "Square of a Binomial" },
    latex: "(a\\pm b)^2 = a^2 \\pm 2ab + b^2",
    note: { tr: "Açılımda orta terim 2ab olur.", en: "Middle term in expansion is 2ab." },
  },
  {
    lessonSlug: "uslu-koklu",
    title: { tr: "Küp Özdeşlikleri", en: "Cube Identities" },
    latex: "a^3 \\pm b^3 = (a\\pm b)(a^2 \\mp ab + b^2)",
    note: { tr: "Toplam ve fark küpleri.", en: "Sum and difference of cubes." },
  },
  // Lesson 3
  {
    lessonSlug: "cebir",
    title: { tr: "Birinci Derece Denklem", en: "Linear Equation" },
    latex: "ax + b = 0 \\Rightarrow x = -\\frac{b}{a}",
    note: { tr: "Tek bilinmeyenli doğrusal denklem.", en: "Single-variable linear equation." },
  },
  {
    lessonSlug: "cebir",
    title: { tr: "İki Bilinmeyenli Sistem", en: "Two-Variable System" },
    latex: "\\begin{cases} a_1x+b_1y=c_1 \\\\ a_2x+b_2y=c_2 \\end{cases}",
    note: { tr: "Yerine koyma veya çıkarma yöntemiyle çözülür.", en: "Solved by substitution or elimination." },
  },
  {
    lessonSlug: "cebir",
    title: { tr: "İkinci Derece Denklem", en: "Quadratic Equation" },
    latex: "ax^2+bx+c=0 \\Rightarrow x = \\frac{-b\\pm\\sqrt{b^2-4ac}}{2a}",
    note: { tr: "Kökler formülü (diskriminant Δ).", en: "Quadratic formula with discriminant Δ." },
  },
  {
    lessonSlug: "cebir",
    title: { tr: "Kökler Toplamı ve Çarpımı", en: "Sum & Product of Roots" },
    latex: "x_1+x_2 = -\\frac{b}{a},\\quad x_1x_2=\\frac{c}{a}",
    note: { tr: "Viyet formülleri.", en: "Vieta's formulas." },
  },
  {
    lessonSlug: "cebir",
    title: { tr: "Diskriminant", en: "Discriminant" },
    latex: "\\Delta = b^2 - 4ac",
    note: { tr: "Δ>0 iki kök, Δ=0 çakışık, Δ<0 reel kök yok.", en: "Δ>0 two roots, Δ=0 repeated, Δ<0 none real." },
  },
  {
    lessonSlug: "cebir",
    title: { tr: "Doğrusal Eşitsizlik", en: "Linear Inequality" },
    latex: "ax + b > 0 \\Rightarrow x > -\\frac{b}{a}\\ (a>0)",
    note: { tr: "Negatif çarpanla çarpınca yön değişir.", en: "Multiplying by negative flips the sign." },
  },
  {
    lessonSlug: "cebir",
    title: { tr: "Polinom Değeri", en: "Polynomial Value" },
    latex: "P(x)=a_nx^n+\\dots+a_0,\\quad P(k)\\text{ yerine yazılarak bulunur}",
    note: { tr: "x yerine k yazılır.", en: "Substitute k for x." },
  },
  {
    lessonSlug: "cebir",
    title: { tr: "Fonksiyon Bileşkesi", en: "Function Composition" },
    latex: "(f\\circ g)(x) = f(g(x))",
    note: { tr: "İç fonksiyon dışına sokulur.", en: "Inner function fed into outer." },
  },
  {
    lessonSlug: "cebir",
    title: { tr: "Logaritma Temel Kuralı", en: "Basic Logarithm Rule" },
    latex: "\\log_a(x) = y \\iff a^y = x",
    note: { tr: "Üslü ifadenin ters fonksiyonudur.", en: "Inverse function of exponentiation." },
  },
  {
    lessonSlug: "cebir",
    title: { tr: "Logaritma Özellikleri", en: "Logarithm Properties" },
    latex: "\\log_a(xy) = \\log_a x + \\log_a y, \\quad \\log_a(x^n) = n \\log_a x",
    note: { tr: "Çarpım toplama, üs katsayıya dönüşür.", en: "Product to sum, power to coefficient." },
  },
  // Lesson 4
  {
    lessonSlug: "oran-mantik",
    title: { tr: "Oran", en: "Ratio" },
    latex: "a:b = \\frac{a}{b}",
    note: { tr: "İki niceliğin bölümü.", en: "Quotient of two quantities." },
  },
  {
    lessonSlug: "oran-mantik",
    title: { tr: "Bölme (Paylaştırma)", en: "Partition by Ratio" },
    latex: "A = \\frac{a}{a+b}\\cdot T,\\quad B = \\frac{b}{a+b}\\cdot T",
    note: { tr: "Toplam T, a:b oranında paylaştırılır.", en: "Total T split in ratio a:b." },
  },
  {
    lessonSlug: "oran-mantik",
    title: { tr: "Doğru Orantı", en: "Direct Proportion" },
    latex: "\\frac{x_1}{y_1} = \\frac{x_2}{y_2}",
    note: { tr: "Biri artınca diğeri orantılı artar.", en: "One increases proportionally with the other." },
  },
  {
    lessonSlug: "oran-mantik",
    title: { tr: "Ters Orantı", en: "Inverse Proportion" },
    latex: "x_1 y_1 = x_2 y_2",
    note: { tr: "Çarpımları sabittir.", en: "Their product is constant." },
  },
  {
    lessonSlug: "oran-mantik",
    title: { tr: "Yüzde", en: "Percentage" },
    latex: "\\%p \\text{ of } A = \\frac{p}{100}\\cdot A",
    note: { tr: "Yüzdeyi yüzdeyle çarp.", en: "Multiply by p/100." },
  },
  {
    lessonSlug: "oran-mantik",
    title: { tr: "Yüzde Artış/Azalış", en: "Percent Increase/Decrease" },
    latex: "Yeni = Eski\\cdot\\left(1 \\pm \\frac{p}{100}\\right)",
    note: { tr: "Artışta +, azalışta − işareti.", en: "+ for increase, − for decrease." },
  },
  {
    lessonSlug: "oran-mantik",
    title: { tr: "İş Problemi", en: "Work Problem" },
    latex: "\\frac{1}{t} = \\frac{1}{t_1}+\\frac{1}{t_2}",
    note: { tr: "Birlikte yapılan işin hızları toplanır.", en: "Combined work rates add up." },
  },
  {
    lessonSlug: "oran-mantik",
    title: { tr: "Hız－Yol－Zaman", en: "Speed－Distance－Time" },
    latex: "x = v\\cdot t,\\quad t=\\frac{x}{v}",
    note: { tr: "Yol = hız × zaman.", en: "Distance = speed × time." },
  },
  {
    lessonSlug: "oran-mantik",
    title: { tr: "Aritmetik Dizi", en: "Arithmetic Sequence" },
    latex: "a_n = a_1 + (n-1)\\cdot d",
    note: { tr: "Her terim bir öncekine d eklenerek bulunur.", en: "Each term adds common difference d." },
  },
  {
    lessonSlug: "oran-mantik",
    title: { tr: "Geometrik Dizi", en: "Geometric Sequence" },
    latex: "a_n = a_1 \\cdot r^{n-1}",
    note: { tr: "Her terim bir öncekine r ile çarpılarak bulunur.", en: "Each term multiplies common ratio r." },
  },
  {
    lessonSlug: "oran-mantik",
    title: { tr: "Permütasyon", en: "Permutation" },
    latex: "P(n, r) = \\frac{n!}{(n-r)!}",
    note: { tr: "Sıralama önemlidir.", en: "Order matters in arrangement." },
  },
  {
    lessonSlug: "oran-mantik",
    title: { tr: "Kombinasyon", en: "Combination" },
    latex: "C(n, r) = \\binom{n}{r} = \\frac{n!}{r!(n-r)!}",
    note: { tr: "Sıralama önemli değildir (seçim).", en: "Order doesn't matter (selection)." },
  },
];
