import { createComponent } from "./createComponent"
import { templateParser } from "./templateParser"

export const tw = new Proxy(
  {},
  {
    get(_, tag: string) {

      return (
        strings: TemplateStringsArray,
        ...expr: any[]
      ) => {

        const base = templateParser(strings, expr)

        return createComponent(tag, base)

      }

    }
  }
)