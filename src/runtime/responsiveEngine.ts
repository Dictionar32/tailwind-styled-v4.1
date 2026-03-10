const screens = ["sm", "md", "lg", "xl", "2xl"]

export function resolveResponsive(
  key: string,
  value: any
) {

  if (typeof value !== "object") {
    return `${key}-${value}`
  }

  let cls = ""

  for (const screen of screens) {

    const v = value[screen]

    if (v !== undefined) {

      cls += ` ${screen}:${key}-${v}`

    }

  }

  return cls.trim()

}