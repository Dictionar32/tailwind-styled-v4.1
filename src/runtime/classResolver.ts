import clsx from "clsx"

import { resolveProps } from "./propEngine"
import { resolveVariants } from "./variantEngine"
import { resolveCompound } from "./compoundVariant"

import { resolvePluginProps } from "../plugins/pluginEngine"

export function resolveClasses(
  base: string,
  variants: any,
  compounds: any,
  props: any
) {

  const propClasses = resolveProps(props)

  const variantClasses = resolveVariants(
    variants,
    props
  )

  const compoundClasses = resolveCompound(
    compounds,
    props
  )

  const pluginClasses = resolvePluginProps(props)

  return clsx(
    base,
    propClasses,
    variantClasses,
    compoundClasses,
    pluginClasses,
    props.className
  )

}