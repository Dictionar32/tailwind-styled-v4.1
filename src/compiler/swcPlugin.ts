import { transformTw } from "./transformTw"

export function swcPlugin(code: string) {

  // regex sederhana, bisa ditingkatkan
  const regex = /tw\.(\w+)`([^`]+)`/g

  return code.replace(regex, (_match, tag, content) => {

    const transformed = transformTw([content], [])

    return `styled.${tag}(${transformed})`

  })

}