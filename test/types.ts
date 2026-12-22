// The hand-written index.d.ts and the implementation's types must describe
// the same module: each is assignable to the other.
import Negotiator = require('..')
import implementation = require('../src/index')
import type { IncomingMessage } from 'node:http'

const declared: typeof Negotiator = implementation
const implemented: typeof implementation = Negotiator
void [declared, implemented]

// the namespace's types and the source's are the same types
type Same<A, B> = [A] extends [B] ? ([B] extends [A] ? true : false) : false
const sameInstance: Same<Negotiator, implementation> = true
const sameHeaders: Same<Negotiator.Headers, implementation.Headers> = true
const sameRequest: Same<Negotiator.Request, implementation.Request> = true
const sameOptions: Same<Negotiator.EncodingOptions, implementation.EncodingOptions> = true
const sameConstructor: Same<Negotiator.Constructor, implementation.Constructor> = true
void [sameInstance, sameHeaders, sameRequest, sameOptions, sameConstructor]

// what code typed against @types/negotiator writes
declare const req: IncomingMessage
const available = ['text/html', 'application/json'] as const
const n: Negotiator = new Negotiator(req)
const type: string | undefined = n.mediaType(available)
const types: string[] = n.mediaTypes()
const language: string | undefined = new Negotiator({ headers: { 'accept-language': 'en' } }).language(['en'])
const charsets: string[] = n.charsets(['utf-8'])
const encoding: string | undefined = n.encoding(['gzip', 'identity'])
void [type, types, language, charsets, encoding]

// and what 1.1.0 has beyond it
const called: Negotiator = Negotiator(req)
const same: typeof Negotiator = Negotiator.Negotiator
const preferred: string[] = n.encodings(['gzip', 'br'], { preferred: ['br'] })
const alias: string | undefined = called.preferredMediaType()
const request: Negotiator.Request = n.request
void [same, preferred, alias, request]

class Sub extends Negotiator {}
const sub: Negotiator = new Sub(req)
void sub

// @ts-expect-error the request needs headers
new Negotiator({})
// @ts-expect-error the available values are strings
n.charsets([1])
// @ts-expect-error preferred is a list
n.encodings([], { preferred: 'br' })
