export function resolveCompound(
  compounds: any[],
  props: any
) {

  if (!compounds) return ""

  let cls = ""

  for (const compound of compounds) {

    let match = true

    for (const key in compound) {

      if (key === "class") continue

      if (props[key] !== compound[key]) {

        match = false
        break

      }

    }

    if (match) {

      cls += " " + compound.class

    }

  }

  return cls.trim()

}