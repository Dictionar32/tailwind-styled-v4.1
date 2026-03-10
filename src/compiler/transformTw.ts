import { templateParser } from "../core/templateParser"

export function transformTw(strings: TemplateStringsArray, ...expr: any[]) {

  const base = templateParser(strings, expr)

  // Hasil compile langsung ke styled-components object syntax
  return `{ className: "${base}" }`

}