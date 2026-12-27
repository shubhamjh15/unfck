import type { Guide } from "./types";

const PRIMES_100 = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97];

export const MATH_GUIDES: Record<string, Guide> = {
  "prime-checker": {
    title: "Prime Number Checker Online, with Python, JS & C++ Code",
    description: "Check any number up to 10²⁴ instantly: prime or not, its factorization and the nearest primes. Plus tested prime-checking code in Python, JavaScript and C++.",
    intro: [
      "Compare 1, 2 and 4. The number 1 has a single positive divisor. The number 2 has two, and 4 has three. Only 2 is prime. For numbers above 2, the two neighboring primes show where your entry falls in the sequence.",
      "It handles numbers up to 10²⁴ (a 1 followed by 24 zeros) exactly. JavaScript's normal numbers lose precision after about 9 × 10¹⁵, so the checker works with BigInt integers and a primality test that is proven correct across that whole range.",
    ],
    steps: [
      "Type one whole number. For a large number, use plain digits or groups of three like 1,000,003.",
      "A “Yes” means prime. A “No” means composite only for integers greater than 1. Zero, one and negative integers are neither prime nor composite.",
      "For a composite number, look for a factor pair in the explanation. For example, 91 equals 7 × 13. The checker can return a verdict even if a full factorization would take too long.",
      "Compare the neighboring primes, or enter another number. The sequence begins at 2, so there is no previous prime at or below 2.",
    ],
    sections: [
      {
        h: "What is a prime number?",
        body: [
          "A prime number is a whole number greater than 1 with exactly two divisors: 1 and itself. 7 is prime because nothing except 1 and 7 divides it evenly. 9 is not, because 9 = 3 × 3.",
          "Whole numbers greater than 1 that aren't prime are called composite. Every composite number can be written as a product of primes in exactly one way (the fundamental theorem of arithmetic). That's why the factorization this tool shows is unique.",
        ],
      },
      {
        h: "How to check if a number is prime by hand",
        body: [
          "For small numbers, trial division is the classic method. You only need to test divisors up to the square root of the number: if n had a factor larger than √n, it would also have a matching factor smaller than √n.",
          { list: ["If the number is 2 or 3, it is prime. If it is even (other than 2), it is not.", "Find √n. For 221, √221 ≈ 14.9.", "Try dividing by each prime up to that limit: 3, 5, 7, 11, 13.", "If none divides evenly, the number is prime. Here 221 ÷ 13 = 17, so 221 = 13 × 17 is composite."], ordered: true },
          "Quick divisibility tricks help: a number is divisible by 3 if its digits add up to a multiple of 3 (for 4,353, 4 + 3 + 5 + 3 = 15, so yes). It is divisible by 5 if it ends in 0 or 5, and by 11 if the alternating sum of its digits is a multiple of 11.",
        ],
      },
      {
        h: "Prime number checker code: Python, JavaScript and C++",
        body: [
          "Writing your own checker? The standard approach is trial division with the 6k ± 1 shortcut: after ruling out 2 and 3, every remaining prime has the form 6k − 1 or 6k + 1, so you only test those candidates, and only up to √n. Each version below was run against the same test set (0, 1, 2, 97, 561, 104,729, 2,147,483,647 and the 12-digit prime 999,999,999,989) and agrees with a Miller–Rabin reference.",
          "Python:",
          { code: "def is_prime(n: int) -> bool:\n    if n < 2:\n        return False\n    if n < 4:\n        return True          # 2 and 3\n    if n % 2 == 0 or n % 3 == 0:\n        return False\n    i = 5                    # every other prime is 6k - 1 or 6k + 1\n    while i * i <= n:\n        if n % i == 0 or n % (i + 2) == 0:\n            return False\n        i += 6\n    return True" },
          "JavaScript (exact for whole numbers up to Number.MAX_SAFE_INTEGER, about 9 × 10¹⁵; use BigInt beyond that):",
          { code: "function isPrime(n) {\n  if (!Number.isSafeInteger(n) || n < 2) return false;\n  if (n < 4) return true; // 2 and 3\n  if (n % 2 === 0 || n % 3 === 0) return false;\n  for (let i = 5; i * i <= n; i += 6) { // every other prime is 6k - 1 or 6k + 1\n    if (n % i === 0 || n % (i + 2) === 0) return false;\n  }\n  return true;\n}" },
          "C++ (64-bit; i <= n / i keeps the loop condition from overflowing):",
          { code: "#include <cstdint>\n\nbool isPrime(std::uint64_t n) {\n    if (n < 2) return false;\n    if (n < 4) return true;                    // 2 and 3\n    if (n % 2 == 0 || n % 3 == 0) return false;\n    for (std::uint64_t i = 5; i <= n / i; i += 6) {  // i <= n / i avoids overflow of i * i\n        if (n % i == 0 || n % (i + 2) == 0) return false;\n    }\n    return true;\n}" },
          "Trial division takes up to about √n ÷ 3 steps, which is instant for numbers in the billions but too slow for 20-digit numbers. For those, use Miller–Rabin with fixed bases (what this checker does): with the first 13 primes as bases it is exact for every number below 3.3 × 10²⁴.",
        ],
      },
      {
        h: "How this checker decides",
        body: [
          "Trial division becomes far too slow for large numbers: a 24-digit number would need around 10¹² divisions. Instead, the checker first removes small prime factors, then runs the Miller–Rabin test.",
          "Miller–Rabin is usually a probabilistic test, but with the first 13 primes (2 to 41) as bases it is proven to give the right answer for every number below 3.3 × 10²⁴. So within this tool's range the verdict is certain, not “probably prime”.",
          "Factorization of composite numbers uses wheel trial division. It is fast when a number has a smallest factor below about 10¹⁰. A product of two very large primes would take too long in a browser, and the tool says so rather than guessing.",
        ],
      },
      {
        h: "Prime numbers up to 100",
        body: [
          `There are ${PRIMES_100.length} primes below 100:`,
          { table: { columns: ["1–20", "21–40", "41–60", "61–80", "81–100"], rows: [[2, 23, 41, 61, 83], [3, 29, 43, 67, 89], [5, 31, 47, 71, 97], [7, 37, 53, 73, ""], [11, "", 59, 79, ""], [13, "", "", "", ""], [17, "", "", "", ""], [19, "", "", "", ""]], caption: "The 25 prime numbers below 100" } },
          "Primes thin out as numbers grow, but they never stop: Euclid proved more than 2,000 years ago that there are infinitely many. Near a number n, roughly one in every ln(n) numbers is prime. That's about 1 in 7 near 1,000 and about 1 in 55 near 10²⁴.",
        ],
      },
      {
        h: "Examples",
        body: [
          {
            table: {
              columns: ["Number", "Prime?", "Why"],
              rows: [
                ["1", "No", "Only one divisor; primes need exactly two"],
                ["2", "Yes", "The only even prime"],
                ["51", "No", "51 = 3 × 17 (digit sum 6 is divisible by 3)"],
                ["91", "No", "91 = 7 × 13, a classic trick question"],
                ["97", "Yes", "Largest prime below 100"],
                ["561", "No", "561 = 3 × 11 × 17, the smallest Carmichael number, which fools simpler tests"],
                ["104,729", "Yes", "The 10,000th prime"],
                ["2,147,483,647", "Yes", "2³¹ − 1, a Mersenne prime"],
              ],
            },
          },
        ],
      },
    ],
    faq: [
      { q: "How do I write a prime number checker in Python?", a: "Return False below 2, True for 2 and 3, False if the number divides by 2 or 3, then test i and i + 2 for i = 5, 11, 17… while i × i ≤ n. The full tested function is in the code section above, with JavaScript and C++ versions." },
      { q: "What is the fastest algorithm to check if a number is prime?", a: "For everyday sizes, trial division up to √n with the 6k ± 1 shortcut is simple and fast. For big numbers, Miller–Rabin with a fixed set of bases is far faster and, with the right bases, exact below 3.3 × 10²⁴. Proving primality of huge numbers uses ECPP or AKS-style proofs." },
      { q: "Is 1 a prime number?", a: "No. A prime must have exactly two different divisors, and 1 has only one (itself). Excluding 1 keeps every number's prime factorization unique." },
      { q: "Is 2 a prime number?", a: "Yes. 2 is divisible only by 1 and 2, which makes it the smallest prime and the only even one. Every other even number is divisible by 2, so it can't be prime." },
      { q: "Is 0 a prime number?", a: "No. 0 is divisible by every whole number, so it has infinitely many divisors. Primes are defined only for whole numbers greater than 1." },
      { q: "Can negative numbers be prime?", a: "Not by the usual definition, which only covers whole numbers greater than 1. Enter a negative number and the checker says no, and still shows the nearest prime above it (2)." },
      { q: "What is the largest known prime number?", a: "As of October 2024 it was 2^136,279,841 − 1, a Mersenne prime with 41,024,320 digits found by the GIMPS project. Primes that large are found with special tests for Mersenne numbers and are far beyond this tool's 10²⁴ limit." },
      { q: "How do I check if a large number is prime?", a: "Paste it into the box: anything up to 10²⁴ gets an exact answer instantly. Beyond that you need software such as PARI/GP or Mathematica, which use proving algorithms like ECPP." },
      { q: "What is the difference between prime and composite numbers?", a: "A prime has exactly two divisors (1 and itself). A composite number has more, so it can be split into smaller factors: 15 = 3 × 5. The numbers 0 and 1 are neither prime nor composite." },
      { q: "How do I list primes or find all the factors of a number?", a: "The Prime Number Generator lists every prime in a range using the sieve of Eratosthenes. For a number that isn't prime, the Prime Factorization Calculator breaks it into prime factors, and the Factor Calculator lists every factor and factor pair." },
    ],
  },
};
