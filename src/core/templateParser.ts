export function templateParser(
  strings: TemplateStringsArray,
  values: any[]
) {
  let result = ""

  for (let i = 0; i < strings.length; i++) {
    result += strings[i]

    if (i < values.length) {
      const value = values[i]

      if (typeof value === "string") {
        result += value
      }

      if (Array.isArray(value)) {
        result += value.join(" ")
      }
    }
  }

  return result
    .trim()
    .replace(/\s+/g, " ")
}