import { setTheme } from "./themeStore"

export function loadDefaultTheme() {

  setTheme({

    colors: {

      primary: "blue-500",

      secondary: "zinc-700",

      foreground: "white"

    },

    spacing: {

      container: "8"

    },

    radius: {

      md: "md",

      lg: "lg",

      xl: "xl"

    }

  })

}