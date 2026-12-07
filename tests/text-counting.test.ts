import { expect, test } from "vitest";
import { sentences, words } from "@/processors/text";
test("words match word processors", () => {
  expect(words("well-known co-op twenty-one e-mail").length).toBe(4);
  expect(words("don't stop 3.14 and 1,000").length).toBe(5);
  expect(words("well-known")[0]).toBe("well-known");
  expect(words("a - b").length).toBe(2);
});
test("sentences keep abbreviations together", () => {
  expect(sentences("Dr. Smith arrived at 3 p.m. today.").length).toBe(1);
  expect(sentences("Hi. How are you? Fine!").length).toBe(3);
  expect(sentences("J. K. Rowling wrote it. It sold well.").length).toBe(2);
  expect(sentences("Wait... what?! Really.").length).toBe(2);
  expect(sentences("I live in the U.S. It is big.").length).toBe(2);
});
