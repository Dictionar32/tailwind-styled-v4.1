import { getTheme } from "./themeStore"

export function resolveToken(
  type: "colors" | "spacing" | "radius",
  value: string
) {

  const theme = getTheme()

  const map = theme[type]

  if (!map) return value

  const token = map[value]

  if (!token) return value

  return token

}