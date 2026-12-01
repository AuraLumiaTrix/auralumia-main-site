import Image from "next/image";
import Link from "next/link";
import { WoundExplorer } from "@/components/wound-explorer";
import { links } from "@/lib/site-content";

const heroPaths = [
  { label: <><em>Erst mal herausfinden</em>, was mich beschäftigt</>, href: links.navigator, external: true },
  {
    label: <>Meine <em>Selbstliebe, Kraft und Weiblichkeit</em> mit Tarot, Meditation und Journaling wiederentdecken</>,
    href: "/angebote",
  },
  { label: <>Mich <em>persönlich</em> begleiten lassen</>, href: "/drei-monde-blueprint" },
  { label: <>Die <em>Methode</em> erlernen</>, href: "/neun-monde-aura-luminess" },
];

const journey = [
  { no: "01", title: "Kostenloser Navigator", text: "Erkenne, welche Glaubenssätze deinen Raum belegen und welcher Bedürfnis-Typ du bist.", href: links.navigator, external: true, image: "/products/somatic-karma-navigator-premium-flatlay.png", action: "Navigator starten" },
  { no: "02", title: "Erfüllungspakete", text: "Wähle aus sensitiven Meditationen, Affirmationen und Ritualanleitungen, transformierendem Journaling, begleitenden Apps und empowernden Onlinekursen zur Selbstermächtigung.", href: "/angebote", image: "/products/product-lilith-sinnlichkeit.jpg", action: "Angebote ansehen" },
  { no: "03", title: "Dein Weg in die Tiefe", text: "Lerne mich persönlich im Gespräch kennen und erhalte einen persönlichen 12-Wochen-Weg mit Analyse und Integrationsplan.", href: "/mentoring#blueprint", image: "/products/product-drei-monde-blueprint.jpg", action: "Blueprint entdecken" },
  { no: "04", title: "Ausbildung & Mentoring", text: "Vertiefe deine Arbeit im Circle Programm oder in persönlicher Begleitung.", href: "/mentoring#circle-programm", image: "/products/product-aura-luminess.jpg", action: "Wege vergleichen" },
];

const testimonials = [
  { quote: "Ich bin so begeistert von der App. Sie ist intuitiv, wunderschön gestaltet und lässt sich ganz einfach in meinen Tagesablauf integrieren.", name: "Marie-Lena B.", context: "Somatic Karma® Tarot App", image: "/testimonial-marie-lena-b.png" },
  { quote: "Ich war auf der Suche nach Unterstützung, Halt und einem sicheren Raum. Genau das habe ich bei Jennifer Olivia gefunden.", name: "Elena M.", context: "Persönliche Begleitung", image: "/testimonial-elena-m-avatar.jpg" },
  { quote: "Diese persönliche Meditation ist für mich eines der schönsten Geschenke, die ich je bekommen habe. Sie gibt mir Kraft und innere Ruhe.", name: "A.N.", context: "Anonym · Individuelle Meditation", initials: "A.N." },
];

export default function Home() {
  return (
    <div className="landing-home">
      <section className="about-home about-home-hero" aria-labelledby="about-home-title">
        <div className="about-home-inner shell">
          <div className="about-home-portrait"><Image src="/about/home-hero-auralumia.png" alt="Jennifer Olivia Kindereit, Gründerin von AuraLumia®. Willkommen in einer weiblich sensitiven Ära von Spiritualität." fill priority sizes="(max-width: 760px) 100vw, 520px" /></div>
          <div className="about-home-copy">
            <h1 id="about-home-title">Verstehe, warum du immer wieder in alte Muster gerätst.</h1>
            <ul className="about-home-questions">
              <li>Du sagst Ja, obwohl du Nein meinst?</li>
              <li>Du trägst viel für andere und merkst erst spät, was du selbst brauchst?</li>
              <li>Oder du hast vielleicht ein schlechtes Gewissen, sobald du dir etwas Gutes erlaubst?</li>
            </ul>
            <p className="about-home-introduction">Hallo, ich bin <strong>Jennifer Olivia</strong>, spirituelle Mentorin und Entwicklerin von Somatic Karma®.</p>
            <p className="about-home-guidance">Mit Körperwahrnehmung, Astrologie und Tarot begleite ich Frauen dabei, wiederkehrende Muster zu erkennen, ihre Bedürfnisse ernster zu nehmen und im Alltag bewusster zu entscheiden.</p>
            <div className="about-home-test">
              <a className="landing-button landing-button-primary" href={links.navigator} target="_blank" rel="noopener noreferrer" aria-describedby="about-home-test-details">Kostenlosen Selbsttest starten</a>
              <p id="about-home-test-details">Ca. 6 Minuten · Persönliche Auswertung als PDF per E-Mail</p>
            </div>
          </div>
        </div>
        <section className="about-home-followup shell" aria-labelledby="about-home-journey-title">
          <div className="about-home-beliefs">
            <header className="landing-section-heading landing-section-heading-centered">
              <p className="landing-kicker">DIE EINLADUNG</p>
              <h2 id="about-home-journey-title">Deine Reise beginnen</h2>
            </header>
            <p className="about-home-belief">Ich glaube zutiefst daran, dass jeder Mensch ganz wird, wenn er sich selbst findet.</p>
            <p className="about-home-mantra">„ICH BIN GANZ. ICH BIN HEIL. ICH BIN ENDLICH BEI MIR SELBST ANGEKOMMEN.“</p>
            <p className="about-home-hand">Mit AuraLumia® möchte ich dir liebevoll meine Hand reichen, damit du deinen Weg nicht allein gehen musst.</p>
          </div>
          <nav className="about-home-paths" aria-label="Dein Einstieg bei AuraLumia">
            <ul>
              {heroPaths.map(({ label, href, external }) => {
                const content = <><span>{label}</span><span aria-hidden="true">›</span></>;
                return (
                  <li key={href}>
                    {external ? <a href={href} target="_blank" rel="noopener noreferrer">{content}</a> : <Link href={href}>{content}</Link>}
                  </li>
                );
              })}
            </ul>
          </nav>
        </section>
      </section>

      <section className="journey-section" aria-labelledby="journey-title">
        <div className="shell">
          <div className="landing-section-heading landing-section-heading-centered">
            <p className="landing-kicker">MEINE ANGEBOTE</p>
            <h2 id="journey-title">Folge mir in die Welt von AuraLumia®</h2>
            <p>Bei AuraLumia® betrachten wir deine karmisch übernommenen, dich im Leben blockierenden Glaubenssätze und entschlüsseln deine Grundbedürfnisse, um deine ganz eigenen Ressourcen nutzbar zu machen und dein wundervolles ICH zu leben.</p>
          </div>
          <div className="journey-grid">
            {journey.map((item) => {
              const content = <><span className="journey-number">{item.no}</span><div className="journey-image"><Image src={item.image} alt="" fill sizes="(max-width: 760px) 88vw, 24vw" /></div><h3>{item.title}</h3><p className="journey-copy">{item.text}</p><b>{item.action}</b></>;
              return item.external ? <a className="journey-card" href={item.href} target="_blank" rel="noopener noreferrer" key={item.no}>{content}</a> : <Link className="journey-card" href={item.href} key={item.no}>{content}</Link>;
            })}
          </div>
        </div>
      </section>

      <section className="wounds-section" aria-labelledby="somatic-karma-title">
        <div className="shell">
          <div className="landing-section-heading landing-section-heading-centered">
            <p className="landing-kicker">MEINE METHODE</p>
            <h2 id="somatic-karma-title">Was ist Somatic Karma®?</h2>
            <p>Vier karmische Narben prägen unbewusst, wie du Sicherheit, Zugehörigkeit, Empfangen und Selbstbestimmung erlebst. Wenn du sie erkennst, kannst du deinen Bedürfnissen mit neuer Klarheit begegnen und anfangen, sie zu leben.</p>
          </div>
          <WoundExplorer variant="home" />
          <Link className="landing-button landing-button-primary wounds-method-button" href="/somatic-karma">Wie ich arbeite</Link>
        </div>
      </section>

      <section className="podcast-home" aria-labelledby="podcast-home-title">
        <div className="podcast-home-inner shell">
          <Link className="podcast-home-art" href="/podcast" aria-label="Podcast-Seite öffnen"><Image src="/podcast-smartphone-transparent.png" alt="Karma mit Zimt und Zucker auf dem Smartphone" fill sizes="(max-width: 760px) 92vw, 520px" /></Link>
          <div className="podcast-home-copy">
            <p className="landing-kicker">PODCAST</p>
            <h2 id="podcast-home-title">Karma mit Zimt und Zucker</h2>
            <p>Persönliche Gespräche über Spiritualität, Selbstliebe, Cycle Breaking und die ungeahnte Macht in unseren Ahnenlinien.</p>
            <div className="landing-actions"><Link className="landing-button landing-button-primary" href="/podcast">Jetzt lauschen</Link></div>
          </div>
        </div>
      </section>

      <section className="voices-home" aria-labelledby="voices-home-title">
        <div className="shell">
          <div className="landing-section-heading landing-section-heading-centered"><p className="landing-kicker">STIMMEN AUS DER COMMUNITY</p><h2 id="voices-home-title">Das sagen unsere Kundinnen</h2></div>
          <div className="voices-grid">
            {testimonials.map((testimonial, index) => <article key={`${testimonial.name}-${testimonial.context}`}><span className="quote-mark" aria-hidden="true">“</span><blockquote>{testimonial.quote}</blockquote><div className="voice-person">{testimonial.image ? <Image src={testimonial.image} alt={testimonial.name} width={56} height={56} /> : <span className="voice-initials" aria-label="Anonymisierte Kundinnenstimme">{testimonial.initials}</span>}<p><strong>{testimonial.name}</strong><span>{testimonial.context}</span></p></div><div className="voice-stars" aria-label="5 von 5 Sternen">★★★★★</div><span className="voice-index">0{index + 1}</span></article>)}
          </div>
        </div>
      </section>

      <section className="home-final-cta">
        <div className="home-final-cta-bg" aria-hidden="true"><Image src="/hero-somatic-dark-mobile.png" alt="" fill sizes="100vw" /></div>
        <div className="shell home-final-cta-copy"><p className="landing-kicker">DEIN NÄCHSTER SCHRITT</p><h2>Bereit für deinen nächsten Schritt?</h2><p>Deine Seele kennt den Weg. Starte jetzt deinen kostenlosen Navigator und entdecke, welches Bedürfnis dich gerade ruft.</p><a className="landing-button landing-button-light" href={links.navigator} target="_blank" rel="noopener noreferrer">Kostenlosen Navigator starten</a></div>
      </section>
    </div>
  );
}
