/** Les motifs de césure du français (paquet `hyphen`, licence ISC), sans types publiés avec lui. */
declare module "hyphen/fr" {
  type Options = { hyphenChar?: string; minWordLength?: number; exceptions?: string[] };
  export function hyphenateSync(texte: string, options?: Options): string;
  export function hyphenate(texte: string, options?: Options): Promise<string>;
}
declare module "hyphen/en-gb" {
  export function hyphenateSync(texte: string, options?: { hyphenChar?: string; minWordLength?: number }): string;
}
declare module "hyphen/en-us" {
  export function hyphenateSync(texte: string, options?: { hyphenChar?: string; minWordLength?: number }): string;
}
declare module "hyphen/de" {
  export function hyphenateSync(texte: string, options?: { hyphenChar?: string; minWordLength?: number }): string;
}
declare module "hyphen/es" {
  export function hyphenateSync(texte: string, options?: { hyphenChar?: string; minWordLength?: number }): string;
}
declare module "hyphen/it" {
  export function hyphenateSync(texte: string, options?: { hyphenChar?: string; minWordLength?: number }): string;
}
declare module "hyphen/pt" {
  export function hyphenateSync(texte: string, options?: { hyphenChar?: string; minWordLength?: number }): string;
}
declare module "hyphen/nl" {
  export function hyphenateSync(texte: string, options?: { hyphenChar?: string; minWordLength?: number }): string;
}
declare module "hyphen/pl" {
  export function hyphenateSync(texte: string, options?: { hyphenChar?: string; minWordLength?: number }): string;
}
declare module "hyphen/ca" {
  export function hyphenateSync(texte: string, options?: { hyphenChar?: string; minWordLength?: number }): string;
}
declare module "hyphen/oc" {
  export function hyphenateSync(texte: string, options?: { hyphenChar?: string; minWordLength?: number }): string;
}
declare module "hyphen/eu" {
  export function hyphenateSync(texte: string, options?: { hyphenChar?: string; minWordLength?: number }): string;
}
