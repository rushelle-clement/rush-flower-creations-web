import Reveal from './Reveal'
import Ornament from './Ornament'

export default function SectionHeading({ eyebrow, title, children, align = 'center', light = false }) {
  const center = align === 'center'
  return (
    <Reveal className={`mb-12 md:mb-16 ${center ? 'mx-auto max-w-2xl text-center' : 'max-w-xl'}`}>
      {eyebrow && <p className={`eyebrow ${light ? 'text-primary-light' : ''}`}>{eyebrow}</p>}
      <h2 className={`mt-4 text-4xl leading-tight md:text-5xl ${light ? 'text-white' : ''}`}>{title}</h2>
      <Ornament className={`mt-5 ${center ? 'mx-auto' : ''}`} />
      {children && <p className={`mt-5 text-base leading-relaxed md:text-lg ${light ? 'text-white/75' : 'text-text-light'}`}>{children}</p>}
    </Reveal>
  )
}
