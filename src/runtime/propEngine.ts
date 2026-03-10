import { resolveToken } from "../theme/tokenResolver"

type PropResolver = (value: any) => string

const propMap: Record<string, PropResolver> = {

  p: (v) => `p-${v}`,

  bg: (v) => `bg-${resolveToken("colors", v)}`,

  text: (v) => `text-${resolveToken("colors", v)}`,

  rounded: (v) => `rounded-${resolveToken("radius", v)}`

}

export function resolveProps(props: any) {

  let cls = ""

  for (const key in props) {

    const resolver = propMap[key]

    if (!resolver) continue

    const value = props[key]

    cls += " " + resolver(value)

  }

  return cls.trim()

}