'use client';

import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { preload } from 'react-dom';
import { NOTES } from '@/components/notes/notes';
import { BookingDialog } from './booking-dialog';
import { FORTY_DAYS, fortyDays } from './quant';
import { CALENDLY, EMAIL, GITHUB, LINKEDIN } from './site';
import { SmoothScroll } from './smooth-scroll';
import { GODS, mountStage } from './stage';
import styles from './home.module.css';

const MAX_VOL = 80;

const STORY = [
  {
    title: 'I come from nowhere near a market.',
    body: ['I grew up in a middle-class home in Koparkhairane, Navi Mumbai. Nothing about it pointed towards trading.'],
    god: ['Hypnos', 'god of sleep.'],
  },
  {
    title: 'At 9:15 I had to be in two places.',
    body: [
      'I found trading in a college dorm. The market opened at 9:15, and so did my first lecture. I could not sit in both, so I taught a machine to sit in one of them.',
      'That was my first algorithm. It was not a good one. It was enough to take me deeper.',
    ],
    god: ['Hermes', 'god of trade, always in two places.'],
  },
  {
    title: 'I applied more than two thousand times.',
    body: ['Most never wrote back. One did. Lotus Capital took me on as a Quant Research Intern.'],
    god: ['Herakles', 'who was set twelve labours.'],
  },
  {
    title: 'Then I asked how much you could take away.',
    body: [
      'From inside a fund, I saw how much capital and how many people it takes. I believed it could be done with far less of both. When the internship ended, I started IndiQuant to prove it.',
    ],
    god: ['Athena', 'goddess of strategy.'],
  },
  {
    title: 'I am twenty-two.',
    body: ['In most serious meetings I am the youngest person there, and I know how that is read. I do not argue with it. I let the work be read instead.'],
    god: ['Apollo', 'the god who stays young.'],
  },
];

const RULES = [
  ['Know', 'The market pays for knowing something it does not. Everything else is noise.'],
  ['Wait', 'Wealth is what time does to good decisions. I would rather compound quietly than be right loudly.'],
  ['Hold back', 'Fortune is not a strategy. Respect risk, survive, and play again tomorrow.'],
  ['Keep my word', 'A name is the one asset that cannot be rebuilt.'],
];

const percent = (v: number) => `${v < 0 ? '−' : ''}${Math.abs(v * 100).toFixed(1)}%`;

function God({ name, role }: { name: string; role: string }) {
  return (
    <p className={styles.note}>
      <b>{name}</b>, {role}
    </p>
  );
}

export function HomePage() {
  const main = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const slider = useRef<HTMLInputElement>(null);
  const stage = useRef<ReturnType<typeof mountStage>>(null);
  const [vol, setVol] = useState(28);
  const [booking, setBooking] = useState(false);
  const days = fortyDays(vol / 100);

  preload(`${GODS}/first.webp`, { as: 'fetch', crossOrigin: 'anonymous' });

  useEffect(() => {
    if (!main.current || !canvas.current) return;
    const steps = [...main.current.querySelectorAll<HTMLElement>(`.${styles.step}`)];
    const mounted = mountStage(canvas.current, main.current, steps, () => Number(slider.current?.value ?? 0) / MAX_VOL);
    stage.current = mounted;
    return mounted.destroy;
  }, []);

  // A real link, so booking still works before the script loads and in a new tab.
  const book = (e: MouseEvent) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    setBooking(true);
  };

  return (
    <div className={styles.page}>
      <a href="#research" className="skip-link">
        Skip to research
      </a>
      <SmoothScroll />
      <main ref={main} className={styles.main}>
        <div className={styles.book}>
          <a href={CALENDLY} className={styles.button} onClick={book}>
            Book a meeting
          </a>
        </div>
        <div className={styles.room}>
          <header className={`${styles.top} ${styles.edge}`}>
            <b>Raif Mondal</b>
            <nav aria-label="Main">
              <a href="#story">Story</a>
              <a href="#volatility">Volatility</a>
              <a href="#research">Research</a>
              <a href="#rules">Rules</a>
            </nav>
          </header>
          <div className={styles.stage}>
            <canvas
              ref={canvas}
              role="img"
              aria-label="Marble statues of Greek gods, each cut into forty horizontal slabs with red cut faces. As the page moves, the slabs of one god slide away and the next is built in its place: Zeus, Hypnos, Hermes, Herakles, Athena, Apollo and Zeus again."
            />
          </div>
          <div className={`${styles.steps} ${styles.edge}`}>
            <section className={styles.step}>
              <div>
                <h1>Every day moves you. The work is to hold your shape.</h1>
                <p>I am Raif Mondal, founder and CEO of IndiQuant, in Navi Mumbai.</p>
                <God name="Zeus" role="king of the gods." />
              </div>
            </section>
            {STORY.map((s, i) => (
              <section key={s.title} className={styles.step}>
                {i === 0 && <span id="story" className={styles.anchor} />}
                <div>
                  <h2>{s.title}</h2>
                  {s.body.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                  <God name={s.god[0]} role={s.god[1]} />
                </div>
              </section>
            ))}
            <section className={styles.step}>
              <span id="volatility" className={styles.anchor} />
              <div className={styles.tool}>
                <h2>This is what volatility does.</h2>
                <p className={styles.long}>
                  Forty slabs, forty trading days. Each one slides by that day’s simulated move. Raise the volatility and see how much is left to
                  recognise.
                </p>
                <div>
                  <label htmlFor="vol">
                    <span>Yearly volatility</span>
                    <output htmlFor="vol">{vol}%</output>
                  </label>
                  <input
                    ref={slider}
                    id="vol"
                    type="range"
                    min={0}
                    max={MAX_VOL}
                    value={vol}
                    onChange={(e) => {
                      setVol(Number(e.target.value));
                      stage.current?.nudge();
                    }}
                  />
                </div>
                <dl className={styles.read}>
                  <div>
                    <dt>Typical day</dt>
                    <dd>±{percent(days.typical)}</dd>
                  </div>
                  <div>
                    <dt>Worst of the forty</dt>
                    <dd>{percent(days.worst)}</dd>
                  </div>
                  <div>
                    <dt>Cost to insure</dt>
                    <dd>{percent(days.insure)}</dd>
                  </div>
                </dl>
                <p className={styles.note}>
                  Cost to insure is the Black-Scholes price of a put at today’s price, for forty trading days, as a share of what it protects.
                </p>
              </div>
            </section>
          </div>
        </div>

        <section id="research" className={`${styles.papers} ${styles.edge}`}>
          <div className={styles.wide}>
            <h2>What I have been working out</h2>
            <ul>
              {NOTES.map((n) => (
                <li key={n.slug}>
                  <a href={`/notes/${n.slug}/`}>
                    <img src={`/notes-art/${n.slug}.svg`} alt="" width={600} height={280} loading="lazy" />
                    <h3>{n.title}</h3>
                    <p>{n.teaser}</p>
                  </a>
                </li>
              ))}
            </ul>
            <p className={styles.note}>
              The drawings illustrate each idea. They are not results. The tools behind the work are in <a href="/toolkit/">the toolkit</a>.
            </p>
          </div>
        </section>

        <section id="rules" className={`${styles.rules} ${styles.edge}`}>
          <div className={styles.wide}>
            <h2>Rules that keep me in one piece</h2>
            <dl>
              {RULES.map(([rule, why]) => (
                <div key={rule}>
                  <dt>{rule}</dt>
                  <dd>{why}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      </main>

      <footer id="contact" className={`${styles.end} ${styles.edge}`}>
        <div className={styles.slabs} aria-hidden="true">
          {FORTY_DAYS.slice(0, 20).map((z, i) => (
            <i
              key={i}
              style={{
                top: `${i * 5}%`,
                backgroundImage: `url(${GODS}/apollo.webp)`,
                backgroundPositionY: `${(i * 5.2687).toFixed(3)}%`,
                ['--d' as string]: `${(z * 16).toFixed(1)}vw`,
              }}
            />
          ))}
        </div>
        <div className={styles.wide}>
          <div className={styles.firms}>
            <div>
              <h2>IndiQuant</h2>
              <p>A quantitative fund, built on less capital and fewer people.</p>
            </div>
            <div>
              <h2>PlayMaker</h2>
              <p>A high-frequency trading firm.</p>
            </div>
          </div>
          <div className={styles.last}>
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
          </div>
          <div className={styles.credit}>
            <span>© 2026 Raif Mondal</span>
            <span>
              Moves are simulated, not market data. Statues made from museum scans by{' '}
              <a href="https://www.smk.dk/en/" target="_blank" rel="noopener">
                SMK, the National Gallery of Denmark
              </a>
              , and{' '}
              <a href="https://threedscans.com/" target="_blank" rel="noopener">
                Three D Scans
              </a>
              .
            </span>
          </div>
        </div>
      </footer>
      <BookingDialog open={booking} onOpenChange={setBooking} />
    </div>
  );
}
