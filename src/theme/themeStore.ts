export type TailwindTheme = {

  colors?: Record<string, string>

  spacing?: Record<string, string>

  radius?: Record<string, string>

}

let theme: TailwindTheme = {}

export function setTheme(newTheme: TailwindTheme) {

  theme = {
    ...theme,
    ...newTheme
  }

}

export function getTheme() {
  return theme
}