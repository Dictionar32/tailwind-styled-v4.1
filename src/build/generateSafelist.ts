import fs from "fs"
import path from "path"
import { extractClasses } from "../compiler/classExtractor"

// Misal scan folder src/
const srcDir = path.resolve(process.cwd(), "src")

function readFiles(dir: string): string[] {
  let content: string[] = []
  const files = fs.readdirSync(dir)
  for (const file of files) {
    const fullPath = path.join(dir, file)
    const stat = fs.statSync(fullPath)
    if (stat.isDirectory()) {
      content = content.concat(readFiles(fullPath))
    } else if (/\.(tsx|ts|jsx|js)$/.test(file)) {
      content.push(fs.readFileSync(fullPath, "utf-8"))
    }
  }
  return content
}

const allCode = readFiles(srcDir).join("\n")
const classes = extractClasses(allCode)

// Tulis safelist ke file JSON
const outputFile = path.resolve(process.cwd(), "tailwind.safelist.json")
fs.writeFileSync(outputFile, JSON.stringify(classes, null, 2))

console.log("[tailwind-styled-v4] Safelist generated:", outputFile)