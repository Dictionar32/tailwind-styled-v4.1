export function resolveVariants(
  variants: any,
  props: any
) {

  if (!variants) return ""

  let cls = ""

  for (const key in variants) {

    const value = props[key]

    if (!value) continue

    const variantMap = variants[key]

    const style = variantMap[value]

    if (style) {

      cls += " " + style

    }

  }

  return cls.trim()

}