import type { BookMeta } from "@/types"
import type { FC } from "react";

type Props = Pick<BookMeta, "id" | "title" | "authors">;

export const BookCard:FC<Props> = ({title}) => {
  return (
    <div className="bg-primary rounded-xl h-[200px] overflow-hidden">
      <div className="h-[140px] bg-mist-600"></div>
      <div className="p-[12px]">
        <div className="font-heading text-sm leading-[120%] text-primary-foreground">{title}</div>
      </div>
    </div>
  )
}