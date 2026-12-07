// Fine gold botanical line-art used as a corner decoration on sections.
export default function CornerLeaves({ className = '' }) {
  return (
    <svg viewBox="0 0 200 200" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden="true"
         className={`pointer-events-none absolute h-48 w-48 text-primary/40 md:h-64 md:w-64 ${className}`}>
      <path d="M10 190C40 140 80 100 150 60" />
      <path d="M40 150c-10-20-6-38 12-48 6 20 0 38-12 48Z" />
      <path d="M60 128c20-4 36 4 42 22-20 4-36-4-42-22Z" />
      <path d="M78 110c-8-22 0-40 20-46 4 22-4 38-20 46Z" />
      <path d="M100 92c20-2 34 8 38 26-20 2-34-8-38-26Z" />
      <path d="M120 76c-4-22 6-38 26-40 0 22-10 36-26 40Z" />
      <circle cx="156" cy="56" r="3" /><circle cx="166" cy="48" r="2.2" /><circle cx="162" cy="38" r="1.6" />
    </svg>
  )
}
