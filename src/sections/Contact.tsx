import { useRef, useState } from 'react'
import emailjs from '@emailjs/browser'
import {
  AlertTriangle,
  ArrowUpRight,
  Check,
  Github,
  Linkedin,
  Loader2,
  Mail,
  Phone,
} from 'lucide-react'
import { profile } from '@/content/profile'
import { useT } from '@/app/providers/locale-context'
import { useAlert } from '@/hooks/useAlert'
import { SectionMark } from '@/components/ui/SectionMark'
import { Emph } from '@/components/ui/Emph'
import { Reveal } from '@/components/ui/Reveal'
import { cn } from '@/lib/cn'
import { Glass } from '@/components/liquid/Glass'
import { Bubble } from '@/components/liquid/Bubble'
import { Scene } from '@/components/liquid/Scene'

const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

const CONFIGURED = Boolean(SERVICE_ID && TEMPLATE_ID && PUBLIC_KEY)

interface FormState {
  name: string
  email: string
  message: string
}

const EMPTY: FormState = { name: '', email: '', message: '' }

// Inputs are wells cut into the glass: a darker inset, lit on focus.
const inputClass =
  'mt-2 w-full rounded-2xl border-0 bg-[rgb(6_10_60/0.18)] px-4 py-3 text-base text-ink ' +
  'shadow-[inset_0_2px_6px_rgb(6_10_60/0.35),inset_0_-1px_0_rgb(255_255_255/0.18)] ' +
  'placeholder:text-ink-subtle/80 transition focus:bg-[rgb(6_10_60/0.28)] focus:outline-none ' +
  'focus:ring-2 focus:ring-on-cobalt/70'

export function Contact() {
  const t = useT()
  const formRef = useRef<HTMLFormElement>(null)
  const [form, setForm] = useState<FormState>(EMPTY)
  const [loading, setLoading] = useState(false)
  const { alert, showAlert } = useAlert()

  const channels = [
    {
      Icon: Mail,
      label: t({ pt: 'E-mail', en: 'Email' }),
      value: profile.contact.email,
      href: `mailto:${profile.contact.email}`,
    },
    {
      Icon: Phone,
      label: t({ pt: 'Telefone', en: 'Phone' }),
      value: profile.contact.phone,
      href: profile.contact.phoneHref,
    },
    { Icon: Github, label: 'GitHub', value: 'github.com/luscacid', href: profile.links.github },
    {
      Icon: Linkedin,
      label: 'LinkedIn',
      value: 'linkedin.com/in/lucas-cid',
      href: profile.links.linkedin,
    },
  ]

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (loading) return

    if (!CONFIGURED) {
      showAlert(
        t({
          pt: 'O formulário ainda não está configurado. Me escreva direto no e-mail abaixo.',
          en: 'The form is not configured yet. Please email me directly using the address below.',
        }),
        'danger',
      )
      return
    }

    setLoading(true)
    try {
      await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        {
          from_name: form.name,
          to_name: profile.name,
          from_email: form.email,
          to_email: profile.contact.email,
          message: form.message,
        },
        PUBLIC_KEY,
      )
      showAlert(
        t({
          pt: 'Mensagem enviada. Respondo assim que possível.',
          en: 'Message sent. I will get back to you shortly.',
        }),
        'success',
      )
      setForm(EMPTY)
      formRef.current?.reset()
    } catch (error) {
      console.error('EmailJS send failed:', error)
      showAlert(
        t({
          pt: 'Não consegui enviar. Tente novamente ou me escreva direto no e-mail.',
          en: 'Sending failed. Try again, or email me directly.',
        }),
        'danger',
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <section id="contato" className="on-cobalt seam-top relative pb-24 pt-20 sm:pb-32 sm:pt-28">
      <Scene
        shapes={[
          {
            kind: 'hook',
            top: '18%',
            right: '-8%',
            size: 'min(56vw,42rem)',
            rotate: 200,
            spin: 60,
            speed: 30,
          },
          { kind: 'dark-orb', bottom: '8%', left: '36%', size: 'min(20vw,15rem)', speed: 60 },
          { kind: 'ring', top: '4%', left: '-6%', size: 'min(28vw,20rem)', speed: 30 },
          {
            kind: 'arch',
            bottom: '-10%',
            left: '-10%',
            size: 'min(40vw,30rem)',
            rotate: 20,
            spin: -40,
            speed: 20,
          },
        ]}
      />
      <Bubble size="min(14vw,10rem)" top="12%" right="36%" depth={0.8} drift={12} />
      <Bubble size="min(7vw,4.5rem)" bottom="14%" right="8%" depth={1.2} drift={9} delay={-4} />
      <div className="section-shell relative z-[3]">
        <SectionMark id="contato" />

        <div className="mt-14 grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2 className="display text-[clamp(3.6rem,9vw,8.5rem)]">
              <Emph text={t({ pt: 'Vamos *conversar*', en: 'Let’s *talk*' })} />
            </h2>
            <p className="mt-8 max-w-md text-pretty text-lg leading-relaxed text-ink-muted">
              {t({
                pt: 'Aberto a oportunidades, freelas e trocas técnicas. Respondo pelo canal que for mais prático para você.',
                en: 'Open to opportunities, freelance work and technical conversations. Reach me on whichever channel is easiest.',
              })}
            </p>

            <Glass
              as="ul"
              radius={32}
              frost={12}
              className="mt-12 px-5 py-2 sm:px-6 [&>*]:relative [&>*]:z-[4]"
            >
              {channels.map(({ Icon, label, value, href }) => (
                <li key={label} className="border-b border-on-cobalt/20 last:border-b-0">
                  <a
                    href={href}
                    target={href.startsWith('http') ? '_blank' : undefined}
                    rel={href.startsWith('http') ? 'noreferrer noopener' : undefined}
                    className="group flex items-center gap-4 py-4"
                  >
                    <Icon size={17} className="shrink-0 opacity-70" />
                    <span className="kicker w-20 shrink-0 opacity-70">{label}</span>
                    <span className="link-draw min-w-0 truncate">{value}</span>
                    <ArrowUpRight
                      size={16}
                      className="ml-auto shrink-0 opacity-60 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100"
                    />
                  </a>
                </li>
              ))}
            </Glass>
          </div>

          <Reveal className="lg:col-span-6">
            <Glass
              as="form"
              ref={formRef}
              onSubmit={handleSubmit}
              radius={40}
              frost={18}
              className="p-6 sm:p-10 [&>*]:relative [&>*]:z-[4]"
            >
              <p className="kicker text-ink-subtle">
                {t({ pt: 'Mensagem direta', en: 'Direct message' })}
              </p>
              <div className="mt-6 grid gap-6 sm:grid-cols-2">
                <label className="block">
                  <span className="text-sm font-medium">{t({ pt: 'Nome', en: 'Name' })}</span>
                  <input
                    required
                    type="text"
                    name="name"
                    autoComplete="name"
                    value={form.name}
                    onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                    placeholder={t({ pt: 'Seu nome', en: 'Your name' })}
                    className={inputClass}
                  />
                </label>

                <label className="block">
                  <span className="text-sm font-medium">{t({ pt: 'E-mail', en: 'Email' })}</span>
                  <input
                    required
                    type="email"
                    name="email"
                    autoComplete="email"
                    value={form.email}
                    onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                    placeholder="voce@empresa.com"
                    className={inputClass}
                  />
                </label>
              </div>

              <label className="mt-6 block">
                <span className="text-sm font-medium">{t({ pt: 'Mensagem', en: 'Message' })}</span>
                <textarea
                  required
                  name="message"
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                  placeholder={t({
                    pt: 'Conte rapidamente o que você precisa.',
                    en: 'Briefly, what do you need?',
                  })}
                  className={cn(inputClass, 'resize-y')}
                />
              </label>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="submit"
                  disabled={loading}
                  className="group inline-flex items-center gap-3 rounded-full bg-on-cobalt py-1.5 pl-5 pr-1.5 text-sm font-medium text-cobalt shadow-[inset_0_-2px_6px_rgb(var(--cobalt)/0.25),0_16px_30px_-14px_rgb(6_10_60/0.8)] transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {loading
                    ? t({ pt: 'Enviando...', en: 'Sending...' })
                    : t({ pt: 'Enviar mensagem', en: 'Send message' })}
                  <span className="grid h-9 w-9 place-items-center rounded-full bg-cobalt text-on-cobalt">
                    {loading ? (
                      <Loader2 size={16} className="animate-spin" />
                    ) : (
                      <ArrowUpRight size={16} />
                    )}
                  </span>
                </button>

                {/* Announced to screen readers as soon as it appears. */}
                <p
                  role="status"
                  aria-live="polite"
                  className={cn(
                    'inline-flex items-center gap-2 text-sm transition-opacity',
                    alert.show ? 'opacity-100' : 'opacity-0',
                    'rounded-full bg-on-cobalt px-3 py-1',
                    alert.type === 'danger' ? 'text-danger' : 'text-success',
                  )}
                >
                  {alert.show &&
                    (alert.type === 'danger' ? <AlertTriangle size={15} /> : <Check size={15} />)}
                  {alert.text}
                </p>
              </div>
            </Glass>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
