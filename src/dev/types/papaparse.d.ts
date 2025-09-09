
declare module 'papaparse' {
  export function parse<T>(
    input: string | File,
    config?: ParseConfig<T>
  ): ParseResult<T>;

  export function unparse(
    data: any[] | { fields: string[]; data: any[][] },
    config?: UnparseConfig
  ): string;

  export interface ParseConfig<T> {
    delimiter?: string;
    newline?: string;
    quoteChar?: string;
    escapeChar?: string;
    header?: boolean;
    dynamicTyping?: boolean | ((field: string | number) => boolean);
    preview?: number;
    encoding?: string;
    worker?: boolean;
    comments?: boolean | string;
    step?: (results: ParseResult<T>, parser: Parser) => void;
    complete?: (results: ParseResult<T>, file?: File) => void;
    error?: (error: ParseError, file?: File) => void;
    download?: boolean;
    skipEmptyLines?: boolean | 'greedy';
    transformHeader?: (header: string, index: number) => string;
    transform?: (value: string, field: string | number) => any;
    delimitersToGuess?: string[];
    // ... and other options
  }

  export interface UnparseConfig {
    quotes?: boolean | boolean[];
    quoteChar?: string;
    escapeChar?: string;
    delimiter?: string;
    header?: boolean;
    newline?: string;
    skipEmptyLines?: boolean;
    columns?: string[];
    // ... and other options
  }

  export interface ParseResult<T> {
    data: T[];
    errors: ParseError[];
    meta: {
      delimiter: string;
      linebreak: string;
      aborted: boolean;
      truncated: boolean;
      cursor: number;
      fields?: string[];
    };
  }

  export interface ParseError {
    type: string;
    code: string;
    message: string;
    row: number;
  }

  export interface Parser {
    pause: () => void;
    resume: () => void;
    abort: () => void;
    // ... and other methods
  }
}
