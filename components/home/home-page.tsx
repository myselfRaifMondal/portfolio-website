'use client';

import { Fragment, useState, type CSSProperties, type MouseEvent } from 'react';
import { NOTES } from '@/components/notes/notes';
import { BookingDialog } from './booking-dialog';
import { CALENDLY, EMAIL, GITHUB, LINKEDIN } from './site';
import { SmoothScroll } from './smooth-scroll';
import styles from './home.module.css';

const MOVES = 'Every day moves you.';
const APPLICATIONS = 'sent '.repeat(2000);
// What is left of the sentence once the rest is taken away: "I could".
const TAKEN = 'Then I asked how much you could take away.'.split(' ');
const LEFT = ['I', 'could'];

const FIRMS = [
  ['IndiQuant', 'A quantitative fund, built on less capital and fewer people.'],
  ['PlayMaker', 'A high-frequency trading firm.'],
];

const RULES = [
  ['Know', 'The market pays for knowing something it does not. Everything else is noise.'],
  ['Wait', 'Wealth is what time does to good decisions. I would rather compound quietly than be right loudly.'],
  ['Hold back', 'Fortune is not a strategy. Respect risk, survive, and play again tomorrow.'],
  ['Keep my word', 'A name is the one asset that cannot be rebuilt.'],
];

export function HomePage() {
  const [booking, setBooking] = useState(false);

  // A real link, so booking still works before the script loads and in a new tab.
  const book = (e: MouseEvent) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    setBooking(true);
  };

  return (
    <div className={styles.page}>
      <a href="#story" className="skip-link">
        Skip to story
      </a>
      <SmoothScroll />
      <main>
        <div className={styles.book}>
          <a href={CALENDLY} className={styles.button} onClick={book}>
            Book a meeting
          </a>
        </div>
        <section className={styles.opening}>
          <header className={styles.top}>
            <b>Raif Mondal</b>
            <nav aria-label="Main">
              <a href="#story">Story</a>
              <a href="#research">Research</a>
              <a href="#rules">Rules</a>
            </nav>
          </header>
          <h1>
            <span className="sr-only">{MOVES} </span>
            <span className={styles.moves} aria-hidden="true">
              {MOVES.split(' ').map((word, w) => (
                <span key={word}>
                  {[...word].map((letter, n) => (
                    <i key={n} style={{ '--n': ((w * 5 + n * 7) % 11) - 5 } as CSSProperties}>
                      {letter}
                    </i>
                  ))}
                </span>
              ))}
            </span>
            <span className={styles.holds}>The work is to hold your shape.</span>
          </h1>
          <p>I am Raif Mondal, founder and CEO of IndiQuant, in Navi Mumbai.</p>
        </section>

        <section id="story" className={styles.nowhere}>
          <h2>
            <span>I come from nowhere</span> <span>near a market.</span>
          </h2>
          <p>I grew up in a middle-class home in Koparkhairane, Navi Mumbai. Nothing about it pointed towards trading.</p>
        </section>

        <section className={styles.two}>
          <div className={styles.pin}>
            <div>
              <h2>At 9:15 I had to be in two places.</h2>
              <b aria-hidden="true">9:15</b>
              <p>I found trading in a college dorm. The market opened at 9:15, and so did my first lecture.</p>
            </div>
            <div>
              <b aria-hidden="true">9:15</b>
              <p>
                I could not sit in both, so I taught a machine to sit in one of them. That was my first algorithm. It was not a good one. It was enough
                to take me deeper.
              </p>
            </div>
          </div>
        </section>

        <section className={styles.applied}>
          <h2>I applied more than two thousand times.</h2>
          <p>Most never wrote back.</p>
          <div className={styles.sent} aria-hidden="true">
            {APPLICATIONS}
          </div>
          <h3>One did.</h3>
          <p>Lotus Capital took me on as a Quant Research Intern.</p>
        </section>

        <section className={styles.less}>
          <div className={styles.pin}>
            <h2>
              {TAKEN.map((word, n) => (
                <Fragment key={n}>
                  <span className={LEFT.includes(word) ? undefined : styles.taken} style={{ '--n': (n * 5) % 8 } as CSSProperties}>
                    {word}
                  </span>{' '}
                </Fragment>
              ))}
            </h2>
            <p>
              From inside a fund, I saw how much capital and how many people it takes. I believed it could be done with far less of both. When the
              internship ended, I started IndiQuant to prove it.
            </p>
          </div>
        </section>

        <section className={styles.young}>
          <h2>I am twenty‑two.</h2>
          <p>
            In most serious meetings I am the youngest person there, and I know how that is read. I do not argue with it. I let the work be read instead.
          </p>
          <b aria-hidden="true">22</b>
        </section>

        <section className={styles.firms} aria-label="What I run">
          {FIRMS.map(([name, what]) => (
            <div key={name}>
              <h2>{name}</h2>
              <p>{what}</p>
            </div>
          ))}
        </section>

        <section id="research" className={styles.papers}>
          <h2>What I have been working out</h2>
          <ul>
            {NOTES.map((n) => (
              <li key={n.slug}>
                <a href={`/notes/${n.slug}/`}>
                  <h3>{n.title}</h3>
                  <p>{n.teaser}</p>
                </a>
              </li>
            ))}
          </ul>
          <p>
            The tools behind the work are in <a href="/toolkit/">the toolkit</a>.
          </p>
        </section>

        <section id="rules" className={styles.rules}>
          <h2>Rules that keep me in one piece</h2>
          <dl>
            {RULES.map(([rule, why]) => (
              <div key={rule}>
                <dt>{rule}</dt>
                <dd>{why}</dd>
              </div>
            ))}
          </dl>
        </section>
      </main>

      <footer id="contact" className={styles.end}>
        <h2>I will not have fun until I deserve to have fun.</h2>
        <p>Until then, I am easy to reach.</p>
        <div className={styles.ways}>
          <a href={CALENDLY} className={styles.button} onClick={book}>
            Book a meeting
          </a>
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          <a href={LINKEDIN} target="_blank" rel="noopener">
            LinkedIn
          </a>
          <a href={GITHUB} target="_blank" rel="noopener">
            GitHub
          </a>
        </div>
        <small>© 2026 Raif Mondal</small>
      </footer>
      <BookingDialog open={booking} onOpenChange={setBooking} />
    </div>
  );
}
