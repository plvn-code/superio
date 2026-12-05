import { notFound } from "next/navigation";

/** Any unknown URL inside a language renders that language's 404 page. */
export const dynamicParams = true;

export default function CatchAll() {
  notFound();
}
