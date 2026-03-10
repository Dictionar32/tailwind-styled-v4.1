import { registerPlugin } from './plugins/registerPlugin';
// Core API
export { tw } from "./core/twProxy"
export { createComponent } from "./core/createComponent"

// Plugins
export { registerPlugin } from "./plugins/registerPlugin"
export { loadBuiltinPlugins } from "./plugins/builtinPlugins"

// Runtime Engines
export { resolveProps } from "./runtime/propEngine"
export { resolveResponsive } from "./runtime/responsiveEngine"
export { resolveVariants } from "./runtime/variantEngine"
export { resolveCompound } from "./runtime/compoundVariant"

// Theme
export { setTheme, getTheme } from "./theme/themeStore"
export { resolveToken } from "./theme/tokenResolver"
export { loadDefaultTheme } from "./theme/defaultTheme"

// Utils
export { mergeClasses } from "./utils/merge"
export { parseClassString } from "./utils/classParser"
export { isObject } from "./utils/isObject"

// Types
export type { TailwindClass } from "./types/tailwind.generated"
export type { StyledComponentProps } from "./types/component"
export type { VariantMap, CompoundVariant } from "./types/variants"
export type { PropMap, PropResolver } from "./types/props"