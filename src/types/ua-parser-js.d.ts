// ua-parser-js 1.x (MIT) ships no types; the fields the User Agent Parser reads.
declare module "ua-parser-js" {
  interface Part {
    name?: string;
    version?: string;
  }
  export interface UAResult {
    ua: string;
    browser: Part & { major?: string };
    engine: Part;
    os: Part;
    device: { vendor?: string; model?: string; type?: string };
    cpu: { architecture?: string };
  }
  export class UAParser {
    constructor(ua?: string);
    getResult(): UAResult;
  }
}
