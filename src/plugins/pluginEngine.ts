type PluginResolver = (value: any) => string

export type TailwindPlugin = {
  name: string
  props: Record<string, PluginResolver>
}

const plugins: TailwindPlugin[] = []

export function addPlugin(plugin: TailwindPlugin) {
  plugins.push(plugin)
}

export function resolvePluginProps(props: any) {

  let cls = ""

  for (const plugin of plugins) {

    const map = plugin.props

    for (const key in map) {

      const resolver = map[key]

      if (props[key] !== undefined) {

        cls += " " + resolver(props[key])

      }

    }

  }

  return cls.trim()

}