"use client";

import NextImage from "next/image";
import { isStock, stockLoader } from "@/lib/stock";

/**
 * next/image wrapper: stock photos load straight from the Unsplash CDN at the
 * exact width requested; local images go through Next's optimizer as usual.
 */
export default function Img(props) {
  return <NextImage {...props} {...(isStock(props.src) ? { loader: stockLoader } : {})} />;
}
