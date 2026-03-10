import clsx from "clsx"
import { styledFactory } from "./styledFactory"

export function createComponent(
  tag: any,
  baseClass: string
) {
  const styled = styledFactory(tag)

  const Component = styled.attrs((props: any) => {

    const { className } = props

    return {
      className: clsx(
        baseClass,
        className
      )
    }

  })``

  return Component
}