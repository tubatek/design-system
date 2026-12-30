import data from './catalog.json'
export const catalog:typeof data
export function suggest(query:string):{version:string,name:string,tokens:string[],code:string}|null
export function drift(text:string):string[]
