import { registerPlugin } from "./registerPlugin"

export function loadBuiltinPlugins() {

  registerPlugin({
    name: "animation",

    props: {
      animate: (v) => `animate-${v}`
    }
  })

  registerPlugin({
    name: "backdrop",

    props: {
      backdrop: (v) => `backdrop-${v}`
    }
  })

  registerPlugin({
    name: "blur",

    props: {
      blur: (v) => `blur-${v}`
    }
  })

  registerPlugin({
    name: "grid",

    props: {
      grid: (v) => `grid-cols-${v}`
    }
  })

}