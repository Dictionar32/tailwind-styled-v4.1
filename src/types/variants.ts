export type VariantMap = Record<string, Record<string, string>>

export type CompoundVariant = Record<string, any> & {
  class: string
}