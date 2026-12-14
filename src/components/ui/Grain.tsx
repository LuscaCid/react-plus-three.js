/** Fixed grain layer behind the whole page. It keeps the large flat areas -
 *  paper, cobalt and night bands - from looking like plain fills, and kills
 *  banding on the gradients. Purely decorative. */
export function Grain() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[60] print:hidden">
      <div className="aurora-grain" />
    </div>
  )
}
