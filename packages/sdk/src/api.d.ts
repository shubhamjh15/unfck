import type { Client, ClientOptions, RunInput, RunOptions, RunResult, Tool } from "./types";
export type * from "./types";
export { UnfckError, type ErrorCode } from "./errors";

/** Runs one tool on this machine. `input` is { text, text2, files, options } as the tool needs. */
export declare function run(tool: string, input?: RunInput, options?: RunOptions): Promise<RunResult>;

/** A client with its own browser runtime (pool size, browser path, cache folder). Call close() when done. */
export declare function createClient(options?: ClientOptions): Client;

/** Stops the shared client's browser now. Optional: it stops by itself 3 s after the last job. */
export declare function close(): Promise<void>;

/** Every tool the package can run. */
export declare function listTools(): Tool[];

/** One tool by id (or by name, e.g. "JSON Formatter"). Throws UnfckError UNKNOWN_TOOL. */
export declare function getTool(id: string): Tool;

/** Tools whose id, name, description or formats contain every word of the query, best first. */
export declare function searchTools(query: string): Tool[];

export declare function listCategories(): { id: string; name: string; description: string; count: number }[];

/** Tools that need a person at the screen (studios, device tests, recorders); they're only on unfck.site. */
export declare function interactiveOnly(): { id: string; name: string }[];
