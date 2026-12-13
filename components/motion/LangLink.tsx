"use client"

import Link from "next/link"
import type { ComponentProps } from "react"
import { rememberPlace } from "@/lib/place"

/** Client-side navigation (prefetched): no full reload, and the reader keeps their place. */
export default function LangLink(props: ComponentProps<typeof Link>) {
  return <Link {...props} scroll={false} onClick={rememberPlace} />
}
