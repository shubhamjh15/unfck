export type ErrorCode =
  /** the tool rejected the input; the message says what's wrong and how to fix it */
  | "TOOL"
  /** no tool has that id */
  | "UNKNOWN_TOOL"
  /** an option is unknown, missing or out of range */
  | "BAD_OPTION"
  /** the input doesn't fit the tool (no text, no files, unreadable path) */
  | "BAD_INPUT"
  /** the tool needs the browser runtime and no Chromium, Chrome or Edge was found */
  | "NO_BROWSER"
  /** runtime "node" was asked for a tool that needs a browser */
  | "RUNTIME_UNSUPPORTED"
  | "TIMEOUT"
  | "ABORTED"
  /** a bug or an engine failure; please report it */
  | "INTERNAL";

export class UnfckError extends Error {
  readonly code: ErrorCode;
  constructor(code: ErrorCode, message: string) {
    super(message);
    this.name = "UnfckError";
    this.code = code;
  }
}
