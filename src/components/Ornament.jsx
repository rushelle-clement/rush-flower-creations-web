// Small gold botanical divider used under headings.
export default function Ornament({ className = '' }) {
  return (
    <svg viewBox="0 0 160 20" className={`h-4 w-32 text-primary ${className}`} aria-hidden="true" fill="none">
      <path d="M2 10h56M102 10h56" stroke="currentColor" strokeWidth="0.8" />
      <path d="M80 2c3 4 3 12 0 16-3-4-3-12 0-16Z" fill="currentColor" opacity=".85" />
      <path d="M80 10c4-5 10-6 14-4-3 4-9 6-14 4ZM80 10c-4-5-10-6-14-4 3 4 9 6 14 4Z" fill="currentColor" opacity=".55" />
      <circle cx="62" cy="10" r="1.6" fill="currentColor" />
      <circle cx="98" cy="10" r="1.6" fill="currentColor" />
    </svg>
  )
}
