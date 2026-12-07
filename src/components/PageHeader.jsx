import { motion, useReducedMotion } from 'framer-motion'
import Ornament from './Ornament'
import Petals from './Petals'

// Banner at the top of inner pages.
export default function PageHeader({ eyebrow, title, intro, image }) {
  const reduce = useReducedMotion()
  return (
    <section className="relative isolate overflow-hidden bg-olive pt-36 pb-20 md:pt-44 md:pb-28">
      <img src={image} alt="" className="absolute inset-0 -z-10 h-full w-full object-cover opacity-35" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-olive/70 via-olive/60 to-olive/90" />
      <Petals count={10} />
      <motion.div
        className="container-page text-center"
        initial={reduce ? false : { opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="eyebrow text-primary-light">{eyebrow}</p>
        <h1 className="mx-auto mt-4 max-w-3xl text-5xl leading-[1.05] text-white md:text-7xl">{title}</h1>
        <Ornament className="mx-auto mt-6 text-primary-light" />
        {intro && <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/80">{intro}</p>}
      </motion.div>
    </section>
  )
}
