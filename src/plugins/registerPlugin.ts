import { addPlugin, TailwindPlugin } from "./pluginEngine"

export function registerPlugin(plugin: TailwindPlugin) {

  if (!plugin.name) {
    throw new Error("Plugin must have a name")
  }

  if (!plugin.props) {
    throw new Error("Plugin must define props")
  }

  addPlugin(plugin)

}