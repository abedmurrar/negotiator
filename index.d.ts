// Types for negotiator 1.1.0, in the shape of @types/negotiator 0.6
// (DefinitelyTyped, MIT), with what 1.1.0 has beyond it: the call without
// `new`, `Negotiator.Negotiator`, `request`, the `preferred` encodings
// option and the `preferred*` aliases. test/types.ts checks them against
// src/index.ts.

declare const Negotiator: Negotiator.Constructor

interface Negotiator {
  /** The request given to the constructor. */
  request: Negotiator.Request

  /**
   * Returns the most preferred charset from the client.
   *
   * @param [available] When provided, returns the most preferred charset
   * from a list of available charsets.
   */
  charset(available?: readonly string[]): string | undefined

  /**
   * Returns an array of preferred charsets ordered by the client preference.
   *
   * @param [available] When provided, returns an array of preferred charsets
   * ordered by priority from a list of available charsets.
   */
  charsets(available?: readonly string[]): string[]

  /**
   * Returns the most preferred encoding from the client.
   *
   * @param [available] When provided, returns the most preferred encoding
   * from a list of available encodings.
   */
  encoding(available?: readonly string[], options?: Negotiator.EncodingOptions): string | undefined

  /**
   * Returns an array of preferred encodings ordered by the client preference.
   *
   * @param [available] When provided, returns an array of preferred encodings
   * ordered by priority from a list of available encodings.
   */
  encodings(available?: readonly string[], options?: Negotiator.EncodingOptions): string[]

  /**
   * Returns the most preferred language from the client.
   *
   * @param [available] When provided, returns the most preferred language
   * from a list of available languages.
   */
  language(available?: readonly string[]): string | undefined

  /**
   * Returns an array of preferred languages ordered by the client preference.
   *
   * @param [available] When provided, returns an array of preferred languages
   * ordered by priority from a list of available languages.
   */
  languages(available?: readonly string[]): string[]

  /**
   * Returns the most preferred media type from the client.
   *
   * @param [available] When provided, returns the most preferred media type
   * from a list of available media types.
   */
  mediaType(available?: readonly string[]): string | undefined

  /**
   * Returns an array of preferred media types ordered by the client preference.
   *
   * @param [available] When provided, returns an array of preferred media
   * types ordered by priority from a list of available media types.
   */
  mediaTypes(available?: readonly string[]): string[]

  /** The same function as `charset`. */
  preferredCharset(available?: readonly string[]): string | undefined
  /** The same function as `charsets`. */
  preferredCharsets(available?: readonly string[]): string[]
  /** The same function as `encoding`. */
  preferredEncoding(available?: readonly string[], options?: Negotiator.EncodingOptions): string | undefined
  /** The same function as `encodings`. */
  preferredEncodings(available?: readonly string[], options?: Negotiator.EncodingOptions): string[]
  /** The same function as `language`. */
  preferredLanguage(available?: readonly string[]): string | undefined
  /** The same function as `languages`. */
  preferredLanguages(available?: readonly string[]): string[]
  /** The same function as `mediaType`. */
  preferredMediaType(available?: readonly string[]): string | undefined
  /** The same function as `mediaTypes`. */
  preferredMediaTypes(available?: readonly string[]): string[]
}

declare namespace Negotiator {
  /** A request's headers, as a negotiator reads them. */
  interface Headers {
    readonly [key: string]: string | readonly string[] | undefined
  }

  /** What a negotiator reads from a request: its headers. */
  interface Request {
    headers: Headers
  }

  /** `encoding()` and `encodings()` options. */
  interface EncodingOptions {
    /** Encodings to prefer, in order, among those of the same quality. */
    preferred?: readonly string[] | undefined
  }

  /** `Negotiator` itself, which works with or without `new`. */
  interface Constructor {
    /** The negotiator constructor receives a request object. */
    new (request: Request): Negotiator
    (request: Request): Negotiator
    prototype: Negotiator
    Negotiator: Constructor
  }
}

export = Negotiator
