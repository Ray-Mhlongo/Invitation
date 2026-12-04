import { useEffect, useRef, useState } from 'react';
import { BsVolumeMuteFill, BsVolumeUpFill, BsPlayFill, BsPauseFill } from 'react-icons/bs';
import './date.css';
import mainGif from './assets/GifData/main_temp.gif';
import yesGif from './assets/GifData/Yes/lovecutie7.gif';

const poem = [
  'Between the miles and skies above,', 'There’s still a little space for us.',
  'Though different cities keep us apart,', 'You’re never far from a thoughtful heart.',
  'No hands to hold, no shared embrace,', 'Just your sweet smile across the space.',
  'And though tonight we’re worlds apart,', 'A little time brings us heart to heart.',
];
const plans = [
  ['🕯️', 'SET THE MOOD', 'Let’s prepare our spaces: fairy lights, candles, comfortable clothes and a little ambience.'],
  ['🍽️', 'DINNER FOR TWO', 'We’ll each make something with what we have at home, then eat together over video call.'],
  ['💌', 'GETTING TO KNOW YOU', 'Romantic, funny and meaningful questions, plus memories, dreams and things we want to experience together.'],
  ['🎸', 'A SONG JUST FOR YOU', 'A private acoustic performance. I’ll play guitar for you.'],
  ['🌙', 'JUST A LITTLE MORE TIME', 'Relax, talk, laugh and enjoy each other’s company.'],
];

export default function App() {
  const [accepted, setAccepted] = useState(false);
  const [later, setLater] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [confettiBits, setConfettiBits] = useState([]);
  const audio = useRef(null);

  useEffect(() => {
    const player = new Audio(`${import.meta.env.BASE_URL}date-song.mp3`);
    player.loop = true;
    player.preload = 'none';
    player.muted = muted;
    player.addEventListener('play', () => setPlaying(true));
    player.addEventListener('pause', () => setPlaying(false));
    player.addEventListener('error', () => setPlaying(false));
    audio.current = player;
    return () => { player.pause(); audio.current = null; };
  }, []);

  const toggleMusic = async () => {
    const player = audio.current;
    if (!player) return;
    player.muted = muted;
    if (playing) player.pause();
    else {
      try { await player.play(); } catch { setPlaying(false); }
    }
  };
  const toggleMute = () => {
    const next = !muted;
    setMuted(next);
    if (audio.current) audio.current.muted = next;
  };
  const accept = () => {
    setAccepted(true);
    setLater(false);
    setConfettiBits(Array.from({ length: 42 }, (_, i) => ({ id: `${Date.now()}-${i}`, left: `${12 + Math.random() * 76}%`, delay: `${Math.random() * 0.45}s`, drift: `${(Math.random() - 0.5) * 180}px` })));
    window.setTimeout(() => setConfettiBits([]), 3200);
    void audio.current?.play().catch(() => {});
  };

  return <main>
    <div className="confetti" aria-hidden="true">{confettiBits.map((bit) => <i key={bit.id} style={{ left: bit.left, animationDelay: bit.delay, '--drift': bit.drift }}>♥</i>)}</div>
    <div className="ambient" aria-hidden="true"><i>♡</i><i>♡</i><i>♡</i><i>♡</i></div>
    <header className="topline"><span>TONIGHT, JUST US</span><span>♡ &nbsp; A little date across the miles</span></header>
    <section className="hero" id="home">
      <div className="hero-copy"><p className="eyebrow reveal">A LITTLE SURPRISE FOR YOU</p>
        <h1 className="reveal delay-1">Hey, Mpho! <span>♥</span></h1>
        <p className="intro reveal delay-2">Guess what? Your favourite human has planned something for you.</p>
        <p className="script reveal delay-3">You’re officially invited to a little virtual date tonight.</p>
        <a className="scroll-link" href="#invitation">Come see <span>↓</span></a>
      </div>
      <div className="hero-art"><div className="art-ring"></div><img src={mainGif} alt="A little animated love note" /><span className="art-note">reserved for my<br/>favourite human</span></div>
      <div className="hero-stamp">TODAY<br/><b>♡</b><br/>YOU + ME</div>
    </section>

    <section className="invitation section" id="invitation">
      <p className="eyebrow">A NOTE FOR YOU</p><h2>Dear Mpho,</h2>
      <div className="letter"><p><strong>My favourite person,</strong> I have a little date planned for us.</p>
        <p>Different cities, different surroundings, but tonight we’re making time for each other.</p>
        <p>No expensive restaurants, no travelling, no complicated plans.</p>
        <p>Just you, me, a video call, some good conversations, a little music and a few moments to make the distance feel a little smaller.</p>
        <p className="question">So, my favourite human…<br/><em>Will you be my date tonight?</em></p></div>
      <div className="choices"><button className="yes" onClick={accept}>YESSS! I’M YOUR DATE <span>♥</span></button><button className="later" onClick={() => { setLater(true); setAccepted(false); }}>Can we pick another time? 🥺</button></div>
      {accepted && <div className="response" role="status"><img src={yesGif} alt="A happy animated response" loading="lazy" decoding="async"/><div><span className="eyebrow">YOU MADE MY DAY</span><h3>YAYYYYY! 🥹❤️</h3><p>You’ve just made your favourite human very happy.</p><p>I cannot wait to spend this little evening with you, Mpho.</p></div></div>}
      {later && <div className="later-response" role="status">That’s okay, my favourite person. Your company is worth waiting for. Let’s find our little moment. ❤️</div>}
    </section>

    <section className="poem-section section"><p className="eyebrow">A FEW WORDS FOR THE MILES</p><h2>A Little Closer</h2><div className="poem">{poem.map((line, index) => <p style={{ '--line': index }} key={line}>{line}</p>)}</div><span className="poem-flourish">✳</span></section>

    <section className="evening section"><div className="section-heading"><p className="eyebrow">A PLAN, IF YOU’RE IN</p><h2>Our Little Evening</h2><p>One screen, two cities, countless things to talk about.</p></div><div className="itinerary">{plans.map(([icon, title, detail], i) => <article className="plan" key={title}><span className="plan-number">0{i + 1}</span><span className="plan-icon">{icon}</span><div><h3>{title}</h3><p>{detail}</p></div></article>)}</div><p className="postscript">Malva Pudding, this evening is all yours. <span>♡</span></p></section>

    <footer><p>Distance is annoying. Good thing video calls exist. <span>♡</span></p><small>MADE WITH A LITTLE THOUGHT, JUST FOR YOU</small></footer>
    <aside className="music" aria-label="Background music controls"><span className={`music-bars ${playing ? 'active' : ''}`} aria-hidden="true"><i/><i/><i/><i/></span><button onClick={toggleMusic} aria-label={playing ? 'Pause music' : 'Play music'}>{playing ? <BsPauseFill/> : <BsPlayFill/>}</button><button onClick={toggleMute} aria-label={muted ? 'Unmute music' : 'Mute music'}>{muted ? <BsVolumeMuteFill/> : <BsVolumeUpFill/>}</button><span className="music-label">A LITTLE MUSIC</span></aside>
  </main>;
}
