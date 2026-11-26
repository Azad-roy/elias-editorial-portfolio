import { AnimatePresence, m } from 'motion/react'
import { ArrowDownRight, ArrowUpRight, Check, Moon, Sun, X } from 'lucide-react'
import { useEffect, useRef, useState, type CSSProperties, type FormEvent, type ReactNode } from 'react'
import { Elias, InkButton, type EliasBook, type EliasTheme } from './components/ui/elias-author-hero'
import { BOOKS, ESSAYS, LETTER, SOCIAL_LINKS, type Essay } from './content'

type Reader = { title: string; eyebrow: string; chapter: string; text: string; topics?: string[] } | null

function SectionHeading({ number, children, id }: { number: string; children: ReactNode; id?: string }) {
  return <div className="section-heading" id={id}><span className="eyebrow mono">{number}</span><h2>{children}</h2><span className="section-heading-rule" /></div>
}

function ReaderModal({ reader, onClose }: { reader: Reader; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    if (!reader) return
    closeRef.current?.focus()
    const onKeyDown = (event: KeyboardEvent) => { if (event.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [onClose, reader])
  return <AnimatePresence>
    {reader && <m.div className="reader-backdrop" role="presentation" onMouseDown={event => { if (event.target === event.currentTarget) onClose() }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <m.article className="reader-sheet" role="dialog" aria-modal="true" aria-labelledby="reader-title" initial={{ opacity: 0, y: 24, rotate: -1 }} animate={{ opacity: 1, y: 0, rotate: 0 }} exit={{ opacity: 0, y: 18, rotate: 1 }} transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}>
        <div className="reader-topline"><span className="mono">{reader.eyebrow}</span><button ref={closeRef} className="icon-button" type="button" onClick={onClose} aria-label="Close reader"><X size={18} /></button></div>
        <div className="reader-content"><span className="eyebrow accent">{reader.chapter}</span><h2 id="reader-title">{reader.title}</h2>{reader.topics && <p className="reader-topics mono">{reader.topics.join(' / ')}</p>}<div className="reader-divider" /><p className="reader-copy">{reader.text}</p><p className="reader-copy reader-copy-small">A note from Elias Monroe on making a little room for what matters.</p></div>
        <div className="reader-bottom mono"><span>ELIAS MONROE</span><span>01 / 01</span></div>
      </m.article>
    </m.div>}
  </AnimatePresence>
}

function bookReader(book: EliasBook): Reader {
  return { title: book.chapterTitle, eyebrow: book.title, chapter: book.chapter, text: book.text, topics: book.topics }
}

function essayReader(essay: Essay): Reader {
  return { title: essay.title, eyebrow: essay.category, chapter: `${essay.date}  /  ${essay.readTime}`, text: essay.text }
}

function BookCard({ book, index, onOpen }: { book: EliasBook; index: number; onOpen: () => void }) {
  return <article className="archive-card" style={{ '--card-cover': book.colors.cover, '--card-spine': book.colors.spine } as CSSProperties}>
    <div className="archive-card-spine" />
    <div className="archive-card-main"><div className="archive-card-meta mono"><span>{String(index + 1).padStart(2, '0')} / 04</span><span>ELIAS MONROE</span></div><div className="archive-card-title-wrap"><div className="archive-art"><span>{index === 0 ? 'A quieter\nhorizon' : index === 1 ? 'Light,\nheld' : index === 2 ? 'The path\nback' : 'Days\nin orbit'}</span><i /></div><div><p className="eyebrow mono">{book.label}</p><h3>{book.title}</h3></div></div><div className="archive-card-bottom"><p className="card-topics mono">{book.topics.join('  /  ')}</p><p className="card-excerpt">{book.text}</p><InkButton label="Read Chapter One" onClick={onOpen} /></div></div>
  </article>
}

function EssayRow({ essay, index, onOpen }: { essay: Essay; index: number; onOpen: () => void }) {
  return <button className="essay-row" type="button" onClick={onOpen}><span className="essay-index mono">0{index + 1}</span><span className="essay-main"><span className="eyebrow mono">{essay.category}</span><span className="essay-title">{essay.title}</span></span><span className="essay-date mono">{essay.date}<small>{essay.readTime}</small></span><span className="essay-arrow"><ArrowUpRight size={20} strokeWidth={1.4} /></span></button>
}

function App() {
  const [theme, setTheme] = useState<EliasTheme>(() => {
    try { return window.localStorage.getItem('elias-theme') === 'dark' ? 'dark' : 'light' } catch { return 'light' }
  })
  const [reader, setReader] = useState<Reader>(null)
  const [contactSent, setContactSent] = useState(false)

  useEffect(() => {
    try { window.localStorage.setItem('elias-theme', theme) } catch { /* Storage can be disabled in private browsing. */ }
    document.documentElement.dataset.theme = theme
  }, [theme])

  const handleContact = (event: FormEvent<HTMLFormElement>) => { event.preventDefault(); setContactSent(true) }
  const resetContact = () => setContactSent(false)
  const footerToggle = () => window.dispatchEvent(new Event('elias:toggle-theme'))

  return <main id="top" data-slot="elias" data-theme={theme} className="bg-ea-page text-ea-ink font-ea-sans min-h-screen overflow-x-clip">
    <Elias theme={theme} onThemeChange={setTheme} brand={{ name: 'Elias', href: '#top' }} name={{ first: 'Elias', last: 'Monroe' }} navStatus={{ label: 'Now writing', detail: 'Book two' }} navLinks={{ left: [{ label: 'Home', href: '#top', active: true }, { label: 'About me', href: '#about' }], right: [{ label: 'Books', href: '#books' }, { label: 'Journal', href: '#journal' }] }} navCta={{ label: 'Contact', href: '#contact' }} intro={{ roles: ['Author', 'Thinker', 'Researcher'], headline: ['Stories and ideas', 'for a more thoughtful', 'tomorrow.'], description: 'I write about human behavior, modern work, and the ideas that shape a better, more intentional life.' }} books={BOOKS} bookCard={{ href: '#books', open: 'Open book', close: 'Close book', folio: '01' }} letter={LETTER} socialLinks={SOCIAL_LINKS} />

    <div className="content-wrap">
      <section className="editorial-section about-section" aria-labelledby="about-title">
        <SectionHeading number="01 / ABOUT ME" id="about"><span id="about-title">A life, considered.</span></SectionHeading>
        <div className="about-grid"><div className="about-quote"><p>“The shape of a life is made in the <em>small things</em> we choose to notice.”</p><span className="accent-rule" /><span className="eyebrow mono">A NOTE ON PAYING ATTENTION</span></div><div className="about-copy"><p className="lead-copy">I’m Elias Monroe, an author and curious observer of the everyday. My work lives at the intersection of behavior, attention, and the ways we spend our time.</p><p>I’m interested in the questions that make a day feel more like our own: what deserves our focus, how work can leave room for living, and why the ordinary moments often turn out to matter most.</p><div className="milestones"><div><span className="mono">01</span><span>Books written</span><span className="mono">04</span></div><div><span className="mono">02</span><span>Years of field notes</span><span className="mono">12+</span></div><div><span className="mono">03</span><span>Current project</span><span className="mono">BOOK TWO</span></div></div></div></div>
      </section>

      <section className="editorial-section books-section" aria-labelledby="books-title">
        <SectionHeading number="02 / BOOKS & EDITIONS" id="books"><span id="books-title">Ideas to keep close.</span></SectionHeading>
        <div className="books-intro"><p>Four books about the habits, attention, and quiet choices that shape a thoughtful life.</p><span className="mono">THE MONROE ARCHIVE&nbsp;&nbsp;·&nbsp;&nbsp;VOL. 01—04</span></div>
        <div className="archive-grid">{BOOKS.map((book, index) => <BookCard key={book.title} book={book} index={index} onOpen={() => setReader(bookReader(book))} />)}</div>
      </section>

      <section className="editorial-section journal-section" aria-labelledby="journal-title">
        <SectionHeading number="03 / JOURNAL" id="journal"><span id="journal-title">A few things I’ve noticed.</span></SectionHeading>
        <div className="journal-intro"><p>Short essays on attention, working well, and being where you are.</p><span className="eyebrow mono">FIELD NOTES · 2024</span></div>
        <div className="essay-list">{ESSAYS.map((essay, index) => <EssayRow key={essay.title} essay={essay} index={index} onOpen={() => setReader(essayReader(essay))} />)}</div>
        <div className="journal-note"><span className="mono">A LIVING ARCHIVE</span><span>New notes arrive when there is something worth saying.</span><ArrowDownRight size={18} strokeWidth={1.3} /></div>
      </section>

      <section className="editorial-section contact-section" aria-labelledby="contact-title">
        <SectionHeading number="04 / CONTACT" id="contact"><span id="contact-title">Let’s begin a conversation.</span></SectionHeading>
        <div className="contact-grid"><div className="contact-aside"><p className="contact-lead">For thoughtful questions, speaking invitations, and notes from your side of the page.</p><div className="contact-detail"><span className="eyebrow mono">GENERAL INQUIRIES</span><a className="ea-link" href="mailto:hello@eliasmonroe.com">hello@eliasmonroe.com <ArrowUpRight size={14} /></a></div><div className="contact-detail"><span className="eyebrow mono">ELSEWHERE</span><div className="contact-socials">{SOCIAL_LINKS.map((link, index) => <span key={link.label}><a className="ea-link" href={link.href} target="_blank" rel="noreferrer">{link.label}</a>{index < SOCIAL_LINKS.length - 1 && <span className="accent">&nbsp; / &nbsp;</span>}</span>)}</div></div><div className="contact-postmark mono"><span>OPEN</span><span>TO A GOOD<br />QUESTION</span><i /></div></div>
          <div className="contact-form-wrap">{!contactSent ? <form className="contact-form" onSubmit={handleContact}><div className="form-topline"><span className="eyebrow mono">A NOTE TO ELIAS</span><span className="form-index mono">FORM 01 — 04</span></div><div className="form-row"><label>Name<input name="name" type="text" placeholder="Your name" autoComplete="name" required /></label><label>Email<input name="email" type="email" placeholder="you@example.com" autoComplete="email" required /></label></div><label>Topic<input name="topic" type="text" placeholder="What’s on your mind?" required /></label><label>Message<textarea name="message" placeholder="Write a few lines..." rows={4} required /></label><div className="form-submit"><span className="mono">YOUR NOTE STAYS BETWEEN US.</span><InkButton label="Seal & Send" icon="up-right" type="submit" /></div></form> : <div className="contact-confirmation" role="status"><span className="confirmation-stamp"><Check size={20} /></span><span className="eyebrow mono">A NOTE HAS BEEN SENT</span><h3>Sealed &amp; Received</h3><p>Thank you for taking the time to write. Your note is safely on its way.</p><button className="text-button mono" type="button" onClick={resetContact}>SEND ANOTHER NOTE <span>↗</span></button></div>}</div>
        </div>
      </section>
    </div>

    <footer className="site-footer"><div className="footer-inner"><span className="footer-copy">© {new Date().getFullYear()} Elias Monroe</span><div className="footer-socials">{SOCIAL_LINKS.map((link, index) => <span key={link.label}><a className="ea-link" href={link.href} target="_blank" rel="noreferrer">{link.label}</a>{index < SOCIAL_LINKS.length - 1 && <span className="accent">&nbsp; / &nbsp;</span>}</span>)}</div><button className="ea-theme-btn footer-theme" type="button" aria-label="Toggle color theme" onClick={footerToggle}>{theme === 'light' ? <Moon size={17} strokeWidth={1.7} /> : <Sun size={17} strokeWidth={1.7} />}</button><a className="back-top ea-link" href="#top">Back to top ↑</a></div><div className="footer-bottom mono"><span>WORDS FOR THE SPACE BETWEEN THINGS</span><span>MADE WITH ATTENTION <span className="accent">✳</span></span></div></footer>
    <ReaderModal reader={reader} onClose={() => setReader(null)} />
  </main>
}

export default App
