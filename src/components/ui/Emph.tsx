import { Fragment } from 'react'

/** Renders `*word*` as <em>. Lets localized headline strings carry their
 *  italic accent without splitting every title into pieces at the call site. */
export function Emph({ text }: { text: string }) {
  const parts = text.split('*')
  return (
    <>
      {parts.map((part, index) =>
        index % 2 === 1 ? <em key={index}>{part}</em> : <Fragment key={index}>{part}</Fragment>,
      )}
    </>
  )
}
