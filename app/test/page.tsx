/* Hallmark · genre: playful · theme: custom (from the user's reference) · footer: none, by request · render sweep not run */
import { Bricolage_Grotesque } from "next/font/google";

const font = Bricolage_Grotesque({ subsets: ["latin"], variable: "--f" });

// Replace the [bracketed] text. Put photos in /public and set the paths, e.g. "/hero.jpg".
const event = {
  brand: "[Brand]",
  name: "[Event name]",
  summary: "[One sentence about the event.]",
  date: "[Date]",
  venue: "[Venue, city]",
  registerUrl: "#join",
  photos: { hero: "", left: "", right: "", next: "" },
  moments: [
    ["Arrive", "[Time and what happens at check-in]"],
    ["Join in", "[Time and the main activity]"],
    ["Stay on", "[Time and what follows]"],
  ],
  next: { name: "[Next event]", note: "[Date and place]", url: "#" },
};

function Photo({ src, label }: { src: string; label: string }) {
  return (
    <div className="photo" role="img" aria-label={label}
      style={src ? { backgroundImage: `url("${src}")` } : undefined}>
      {!src && <span>{label}</span>}
    </div>
  );
}

const css = `
:root{--paper:#faf7f2;--card:#fff;--ink:#1c1530;--pop:#ff7a45;--soft:#dcd3ff;--muted:#5d576b;--light:#fff;--shade:rgb(20 12 40/.72)}
html,body{margin:0;overflow-x:clip;background:var(--paper);scroll-behavior:smooth}
.page{font-family:var(--f),system-ui,sans-serif;color:var(--ink);max-width:960px;margin:auto;padding:16px 16px 80px}
.page *{box-sizing:border-box}
.page h1,.page h2,.page h3{margin:0;letter-spacing:-.045em;line-height:.95;font-weight:800;overflow-wrap:break-word;min-width:0}
.page h1{font-size:clamp(3rem,10vw,6.5rem)}
.page h2{font-size:clamp(2.2rem,6vw,3.5rem)}
.page h3{font-size:1.6rem}
.page p{margin:0;line-height:1.5}
.page a{color:inherit}
.page a:focus-visible{outline:3px solid var(--pop);outline-offset:3px}
.nav{position:sticky;top:12px;z-index:5;display:flex;justify-content:space-between;align-items:center;gap:16px;background:var(--ink);color:var(--light);border-radius:99px;padding:6px 6px 6px 22px;font-weight:700}
.page .btn{display:inline-block;background:var(--pop);color:var(--ink);border-radius:99px;padding:13px 24px;font-weight:700;text-decoration:none;transition:transform .18s}
.page .btn:hover{transform:translateY(-2px)}
.hero{position:relative;margin-top:24px;border-radius:28px;overflow:hidden;display:grid}
.hero>*{grid-area:1/1}
.hero .photo{min-height:min(520px,70vh)}
.over{position:relative;align-self:end;padding:32px;color:var(--light);background:linear-gradient(transparent,var(--shade) 35%);display:grid;gap:16px;justify-items:start}
.photo{background:var(--ink) center/cover;color:var(--light);border-radius:20px;min-height:320px;display:grid;place-content:start center;padding:24px}
.hero .photo{border-radius:0}
.pair{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin-top:12px}
.section{margin-top:96px;display:grid;gap:28px}
.cards{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}
.cards div{background:var(--card);border-radius:20px;padding:24px;display:grid;gap:40px;align-content:space-between}
.cards p{color:var(--muted)}
.page .next{display:grid;grid-template-columns:minmax(0,1.4fr) minmax(0,1fr);gap:12px;background:var(--soft);border-radius:24px;padding:12px;text-decoration:none;margin-top:96px}
.next>div:first-child{align-self:center;padding:20px;display:grid;gap:10px}
.next .photo{min-height:200px}
.join{margin-top:96px;background:var(--pop);border-radius:28px;padding:48px 32px;display:grid;gap:20px;justify-items:start}
.page .join .btn{background:var(--ink);color:var(--light)}
@media(max-width:640px){.pair,.cards,.page .next{grid-template-columns:minmax(0,1fr)}.over{padding:20px}}
@media(prefers-reduced-motion:reduce){html,body{scroll-behavior:auto}.page .btn{transition:none}}
`;

export default function EventPage() {
  return (
    <main className={`page ${font.variable}`}>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <nav className="nav">
        <span>{event.brand}</span>
        <a className="btn" href={event.registerUrl}>Save a spot</a>
      </nav>

      <header className="hero">
        <Photo src={event.photos.hero} label="Crowd photo" />
        <div className="over">
          <h1>{event.name}</h1>
          <p>{event.summary}</p>
          <p><strong>{event.date}, {event.venue}</strong></p>
          <a className="btn" href={event.registerUrl}>Save a spot</a>
        </div>
      </header>

      <section className="section">
        <h2>How the day goes.</h2>
        <div className="cards">
          {event.moments.map(([title, text]) => (
            <div key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="pair">
        <Photo src={event.photos.left} label="People photo" />
        <Photo src={event.photos.right} label="Detail photo" />
      </div>

      <a className="next" href={event.next.url}>
        <div>
          <h2>{event.next.name}</h2>
          <p>{event.next.note}</p>
        </div>
        <Photo src={event.photos.next} label="Next event photo" />
      </a>

      <section className="join" id="join">
        <h2>Come be part of it.</h2>
        <p>[How to register, price and last date to sign up.]</p>
        <a className="btn" href="mailto:[email]">Email to register</a>
      </section>
    </main>
  );
}