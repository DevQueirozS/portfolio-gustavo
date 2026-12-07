import { useRef, useState, type FormEvent } from 'react'
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
} from 'motion/react'
import {
  ArrowUpRight,
  ChevronDown,
  Code,
  Briefcase,
  Mail,
  MapPin,
  MessageCircle,
  PenTool,
} from 'lucide-react'
import { Button } from './components/ui/button'
import { Input, Textarea } from './components/ui/field'
import {
  apps,
  education,
  jobs,
  profile,
  projects,
  stack,
  type Project,
} from './data'
import { cn } from './lib'

const waLink = (text: string) =>
  `https://wa.me/${profile.phone}?text=${encodeURIComponent(text)}`


const line = {
  hidden: { y: '110%' },
  show: (i: number) => ({
    y: 0,
    transition: { duration: 0.8, delay: 0.1 + i * 0.12, ease: [0.22, 1, 0.36, 1] as const },
  }),
}

function Hero() {
  return (
    <header className="relative px-5 pt-8 pb-16 sm:px-10 md:pt-14">
      <nav className="mx-auto flex max-w-5xl items-center justify-between text-sm font-semibold">
        <span className="font-display text-lg font-extrabold">GQ</span>
        <div className="flex gap-5">
          <a href="#projetos" className="hover:text-cobalt">Projetos</a>
          <a href="#carreira" className="hover:text-cobalt">Carreira</a>
          <a href="#contato" className="hover:text-cobalt">Contato</a>
        </div>
      </nav>

      <div className="mx-auto mt-14 max-w-5xl md:mt-24">
        <h1 className="font-display text-[clamp(3.6rem,17vw,9.5rem)] leading-[0.9] font-extrabold tracking-[-0.04em]">
          {['Gustavo', 'Queiroz'].map((word, i) => (
            <span key={word} className="block overflow-hidden pb-[0.08em]">
              <motion.span
                className={cn('block', i === 1 && 'text-cobalt')}
                variants={line}
                custom={i}
                initial="hidden"
                animate="show"
              >
                {word}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p
          className="mt-8 max-w-md text-xl leading-snug font-medium text-ink/80"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
        >
          Desenvolvedor web e mobile. Crio sistemas de gestão, sites e apps que já estão na Play Store.
        </motion.p>

        <motion.div
          className="mt-6 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-slate"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.75 }}
        >
          <MapPin className="size-4" aria-hidden />
          {profile.city}
        </motion.div>

        <motion.div
          className="mt-8 flex flex-col gap-3 sm:flex-row"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.85, duration: 0.6 }}
        >
          <Button asChild>
            <a href={waLink('Olá, Gustavo! Vi seu portfólio e quero conversar.')} target="_blank" rel="noreferrer">
              <MessageCircle className="size-5" aria-hidden /> Chamar no WhatsApp
            </a>
          </Button>
          <Button asChild variant="outline">
            <a href="#projetos">Ver projetos</a>
          </Button>
        </motion.div>
      </div>
    </header>
  )
}

function Apps() {
  return (
    <section className="bg-ink px-5 py-16 text-paper sm:px-10" aria-labelledby="apps-title">
      <div className="mx-auto max-w-5xl">
        <h2 id="apps-title" className="font-display text-3xl leading-tight font-bold sm:text-5xl">
          3 apps publicados na Play Store
        </h2>
        <p className="mt-3 max-w-md text-paper/70">
          Cada um em uma tecnologia diferente. Toque no ícone para abrir na loja.
        </p>

        <ul className="mt-10 grid grid-cols-3 gap-4 sm:gap-8">
          {apps.map((app, i) => (
            <motion.li
              key={app.name}
              initial={{ y: 40, rotate: i % 2 ? 6 : -6, opacity: 0 }}
              whileInView={{ y: 0, rotate: 0, opacity: 1 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ type: 'spring', stiffness: 160, damping: 14, delay: i * 0.12 }}
            >
              <motion.a
                href={app.url}
                target="_blank"
                rel="noreferrer"
                className="group flex flex-col items-center text-center"
                whileHover={{ y: -8, rotate: -3 }}
                whileTap={{ scale: 0.92 }}
              >
                <span
                  className={cn(
                    'font-display grid aspect-square w-full max-w-36 place-items-center rounded-[28%] text-3xl font-extrabold shadow-[0_18px_0_-8px_rgba(255,255,255,0.08)] sm:text-5xl',
                    app.bg,
                    app.fg,
                  )}
                  aria-hidden
                >
                  {app.initials}
                </span>
                <span className="mt-4 text-sm leading-tight font-semibold sm:text-base">{app.name}</span>
                <span className="mt-1 text-xs text-paper/60 sm:text-sm">{app.tech}</span>
              </motion.a>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function Marquee() {
  const items = [...stack, ...stack]
  return (
    <div className="overflow-hidden border-y-2 border-ink bg-butter py-4" aria-label={`Tecnologias: ${stack.join(', ')}`}>
      <div className="marquee-track flex w-max gap-10 font-display text-2xl font-bold whitespace-nowrap" aria-hidden>
        {items.map((s, i) => (
          <span key={i}>{s}</span>
        ))}
      </div>
    </div>
  )
}

function ProjectRow({ project, open, onToggle }: { project: Project; open: boolean; onToggle: () => void }) {
  const id = project.title.replace(/\W+/g, '-').toLowerCase()
  return (
    <li className="border-b-2 border-ink/90">
      <h3>
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={open}
          aria-controls={id}
          className="flex min-h-20 w-full items-center justify-between gap-4 py-5 text-left"
        >
          <span>
            <span className="font-display block text-2xl leading-tight font-bold sm:text-4xl">{project.title}</span>
            <span className="mt-1 block text-sm text-slate">{project.status}</span>
          </span>
          <motion.span
            animate={{ rotate: open ? 180 : 0 }}
            className="grid size-10 shrink-0 place-items-center rounded-full border-2 border-ink"
          >
            <ChevronDown className="size-5" aria-hidden />
          </motion.span>
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={id}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="pb-6">
              <p className="max-w-xl text-lg leading-relaxed text-ink/85">{project.summary}</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {project.stack.map((s) => (
                  <li key={s} className="rounded-full bg-mist px-3 py-1 text-sm font-medium">{s}</li>
                ))}
              </ul>
              <Button asChild className="mt-6" variant="ink">
                <a href={project.url} target="_blank" rel="noreferrer">
                  {project.linkLabel} <ArrowUpRight className="size-5" aria-hidden />
                </a>
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  )
}

function Projects() {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <section id="projetos" className="px-5 py-20 sm:px-10" aria-labelledby="proj-title">
      <div className="mx-auto max-w-5xl">
        <h2 id="proj-title" className="font-display text-4xl leading-none font-extrabold tracking-tight sm:text-6xl">
          Projetos
        </h2>
        <ul className="mt-10 border-t-2 border-ink/90">
          {projects.map((p, i) => (
            <ProjectRow
              key={p.title}
              project={p}
              open={open === i}
              onToggle={() => setOpen(open === i ? null : i)}
            />
          ))}
        </ul>
      </div>
    </section>
  )
}

function Career() {
  const ref = useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 70%'] })
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 24 })

  return (
    <section id="carreira" className="bg-mist px-5 py-20 sm:px-10" aria-labelledby="car-title">
      <div className="mx-auto max-w-5xl">
        <h2 id="car-title" className="font-display text-4xl leading-none font-extrabold tracking-tight sm:text-6xl">
          Carreira
        </h2>
        <p className="mt-3 text-slate">Desde 2020 trabalhando com desenvolvimento.</p>

        <ol ref={ref} className="relative mt-12 ml-3 space-y-12 border-l-2 border-ink/15 pl-8">
          <motion.span
            aria-hidden
            style={{ scaleY, transformOrigin: 'top' }}
            className="absolute top-0 -left-[2px] h-full w-[2px] bg-cobalt"
          />
          {jobs.map((job) => (
            <li key={job.company} className="relative">
              <span aria-hidden className="absolute top-2 -left-[41px] size-4 rounded-full border-4 border-mist bg-cobalt" />
              <p className="text-sm font-semibold text-cobalt">{job.period}</p>
              <h3 className="font-display mt-1 text-2xl font-bold sm:text-3xl">{job.company}</h3>
              <p className="font-medium">{job.role}</p>
              <p className="mt-3 max-w-xl text-ink/85">{job.text}</p>
              <p className="mt-2 max-w-xl text-sm text-slate">{job.stack}</p>
              {job.side && (
                <div className="mt-5 max-w-xl rounded-2xl bg-butter p-4">
                  <p className="font-display text-lg font-bold">{job.side.company}</p>
                  <p className="mt-1 text-sm">{job.side.text}</p>
                </div>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

function Education() {
  return (
    <section className="px-5 py-20 sm:px-10" aria-labelledby="edu-title">
      <div className="mx-auto max-w-5xl">
        <h2 id="edu-title" className="font-display text-4xl leading-none font-extrabold tracking-tight sm:text-6xl">
          Formação
        </h2>
        <ul className="mt-10 divide-y-2 divide-ink/90 border-y-2 border-ink/90">
          {education.map((e) => (
            <li key={e.title} className="flex flex-col gap-1 py-5 sm:flex-row sm:items-baseline sm:justify-between">
              <div>
                <h3 className="font-display text-xl font-bold sm:text-2xl">{e.title}</h3>
                <p className="text-slate">{e.detail}</p>
              </div>
              <p className="text-sm font-semibold text-cobalt">{e.period}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
function Contact() {
  const [name, setName] = useState('')
  const [message, setMessage] = useState('')
  const [sent, setSent] = useState<'whatsapp' | 'email' | null>(null)

  const text = `Olá, Gustavo! Aqui é ${name.trim()}.\n\n${message.trim()}`

  function send(channel: 'whatsapp' | 'email') {
    if (channel === 'whatsapp') {
      window.open(waLink(text), '_blank', 'noopener')
    } else {
      window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(
        'Contato pelo portfólio',
      )}&body=${encodeURIComponent(text)}`
    }
    setSent(channel)
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault()
    send('whatsapp')
  }

  return (
    <section id="contato" className="bg-cobalt px-5 py-20 text-white sm:px-10" aria-labelledby="contact-title">
      <div className="mx-auto grid max-w-5xl gap-12 md:grid-cols-2">
        <div>
          <h2 id="contact-title" className="font-display text-4xl leading-none font-extrabold tracking-tight sm:text-6xl">
            Vamos conversar?
          </h2>
          <p className="mt-4 max-w-sm text-white/85">
            Conte o que você precisa. A mensagem abre no seu WhatsApp ou no seu e-mail, já pronta para enviar.
          </p>
          <ul className="mt-8 space-y-3 font-semibold">
            <li>
              <a className="inline-flex items-center gap-3 py-1 hover:text-butter" href={waLink('Olá, Gustavo!')} target="_blank" rel="noreferrer">
                <MessageCircle className="size-5" aria-hidden /> {profile.phoneLabel}
              </a>
            </li>
            <li>
              <a className="inline-flex items-center gap-3 py-1 hover:text-butter" href={`mailto:${profile.email}`}>
                <Mail className="size-5" aria-hidden /> {profile.email}
              </a>
            </li>
            <li>
              <a className="inline-flex items-center gap-3 py-1 hover:text-butter" href={profile.linkedin} target="_blank" rel="noreferrer">
                <Briefcase className="size-5" aria-hidden /> LinkedIn
              </a>
            </li>
            {profile.github.map((g) => (
              <li key={g.url}>
                <a className="inline-flex items-center gap-3 py-1 hover:text-butter" href={g.url} target="_blank" rel="noreferrer">
                  <Code className="size-5" aria-hidden /> GitHub: {g.label}
                </a>
              </li>
            ))}
            <li>
              <a className="inline-flex items-center gap-3 py-1 hover:text-butter" href={profile.figma} target="_blank" rel="noreferrer">
                <PenTool className="size-5" aria-hidden /> Figma
              </a>
            </li>
          </ul>
        </div>

        <form onSubmit={onSubmit} className="rounded-3xl bg-paper p-5 text-ink sm:p-7">
          <label className="block text-sm font-semibold" htmlFor="nome">Seu nome</label>
          <Input id="nome" className="mt-2" required value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" />

          <label className="mt-5 block text-sm font-semibold" htmlFor="msg">Mensagem</label>
          <Textarea id="msg" className="mt-2" required value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Ex.: preciso de um app para minha empresa" />

          <div className="mt-6 flex flex-col gap-3">
            <Button type="submit">
              <MessageCircle className="size-5" aria-hidden /> Enviar pelo WhatsApp
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                const f = document.querySelector<HTMLFormElement>('#contato form')
                if (f?.reportValidity()) send('email')
              }}
            >
              <Mail className="size-5" aria-hidden /> Enviar por e-mail
            </Button>
          </div>

          <AnimatePresence>
            {sent && (
              <motion.p
                role="status"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="mt-4 rounded-xl bg-butter px-4 py-3 text-sm font-semibold"
              >
                {sent === 'whatsapp'
                  ? 'WhatsApp aberto com a sua mensagem. Toque em enviar por lá.'
                  : 'Seu app de e-mail abriu com a mensagem pronta.'}
              </motion.p>
            )}
          </AnimatePresence>
        </form>
      </div>
    </section>
  )
}

export default function App() {
  return (
    <>
      <Hero />
      <Apps />
      <Marquee />
      <main>
        <Projects />
        <Career />
        <Education />
        <Contact />
      </main>
      <footer className="bg-ink px-5 py-8 text-center text-sm text-paper/70">
        {profile.name} · {profile.city}
      </footer>
    </>
  )
}
