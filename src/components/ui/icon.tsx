/** A line icon (Tabler, MIT licence). The drawings are in src/icons/paths.ts. It only decorates: the words beside it, or an aria-label, say what it means */
export function Icon({ drawing, className }: { drawing: string; className?: string }) {
  return (
    <svg
      className={className ? `icon ${className}` : 'icon'}
      viewBox="0 0 24 24"
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: drawing }}
    />
  )
}
