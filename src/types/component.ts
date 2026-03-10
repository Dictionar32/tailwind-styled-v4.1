import { TailwindClass } from "./tailwind.generated"

export type StyledComponentProps = {
  className?: string
} & Record<string, any> & {
  tw?: TailwindClass | TailwindClass[]
}