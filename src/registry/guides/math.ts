import type { Guide } from "./types";

const PRIMES_100 = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97];

export const MATH_GUIDES: Record<string, Guide> = {
  "prime-checker": {
    title: "Prime Number Checker: Is It Prime? Instant Answer",
    description: "Type any whole number up to 10²⁴ and see instantly whether it's prime. Not prime? You get its prime factorization plus the nearest primes either side.",
    intro: [
      "Type a whole number and the answer appears as you type: prime or not. If it isn't prime you also get its smallest factor and its full prime factorization, so you can see exactly why. For every number you get the nearest prime below and above it.",
      "It handles numbers up to 10²⁴ (a 1 followed by 24 zeros) exactly. JavaScript's normal numbers lose precision after about 9 × 10¹⁵, so the checker works with BigInt integers and a primality test that is proven correct across that whole range.",
    ],
    steps: [
      "Type or paste a whole number into the box. Commas, spaces and underscores are ignored, so 1,000,003 works.",
      "Read the verdict: “Yes ✓” means prime, “No” means composite.",
      "For a composite number, check the factorization row (for example 360 = 2^3 × 3^2 × 5) to see its building blocks.",
      "Use the previous and next prime rows to step to the closest primes, or type a new number.",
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
