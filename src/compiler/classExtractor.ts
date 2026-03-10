import fs from "fs"

export function extractClasses(code: string) {

  const regex = /tw\.\w+`([^`]+)`/g

  const classes = new Set<string>()

  let match: RegExpExecArray | null

  while ((match = regex.exec(code))) {

    const clsList = match[1].trim().split(/\s+/)

    clsList.forEach(c => classes.add(c))

  }

  return Array.from(classes)

}