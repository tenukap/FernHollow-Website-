import { useEffect, useRef, useState } from 'react';
import Header, { sections } from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';
import Hero from '../components/Hero.jsx';
import Loader from '../components/Loader.jsx';
import SoundToggle from '../components/SoundToggle.jsx';
import Valley from '../components/Valley.jsx';
import Flowers from '../sections/Flowers.jsx';
import Weddings from '../sections/Weddings.jsx';
import About from '../sections/About.jsx';
import Journal from '../sections/Journal.jsx';
import Enquire from '../sections/Enquire.jsx';
import { createAudio } from '../scene/createAudio.js';

// which section is on screen, and whether we have scrolled away from the top
function useScrollSpy() {
  const [state, setState] = useState({ active: '', solid: false });
  useEffect(() => {
    const update = () => {
      const line = window.innerHeight * 0.4;
      let active = '';
      for (const [id] of sections) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) active = id;
      }
      // the last section may be too short to reach the line at the bottom of the page
      if (window.scrollY > 0 && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
        active = 'enquire';
      }
      const solid = window.scrollY > 40;
      setState((s) => (s.active === active && s.solid === solid ? s : { active, solid }));
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);
  return state;
}

export default function Home() {
  const [ready, setReady] = useState(false);
  const [showUi, setShowUi] = useState(false);
  const [soundOn, setSoundOn] = useState(false);
  const [heroVisible, setHeroVisible] = useState(true);
  const { active, solid } = useScrollSpy();
  const heroRef = useRef(null);
  const heroVisibleRef = useRef(true);
  const valleyRef = useRef(null);
  const audioRef = useRef(null);
  if (audioRef.current === null) audioRef.current = createAudio();

  // stop the sound when leaving the home page
  useEffect(() => () => audioRef.current.destroy(), []);

  // hovering the arrow pauses the flight, scatters the flowers and muffles the sound
  const hover = (on) => {
    valleyRef.current?.setHover(on);
    audioRef.current.muffle(on);
  };
  const toggleSound = () => setSoundOn(audioRef.current.toggle());

  // stop drawing the 3D scene while it is scrolled out of view
  useEffect(() => {
    const watcher = new IntersectionObserver(([entry]) => {
      heroVisibleRef.current = entry.isIntersecting;
      setHeroVisible(entry.isIntersecting);
      valleyRef.current?.setActive(entry.isIntersecting);
      if (!entry.isIntersecting) hover(false);
    });
    watcher.observe(heroRef.current);
    return () => watcher.disconnect();
  }, []);

  return (
    <div className="page home">
      <div className="sky" aria-hidden="true" />
      <div className="grain" aria-hidden="true" />
      <Header active={active} solid={solid} />
      <main>
        <div className="hero-screen" ref={heroRef}>
          <Valley
            valleyRef={valleyRef}
            onReady={() => {
              setReady(true);
              valleyRef.current?.setActive(heroVisibleRef.current);
            }}
            onIntroDone={() => setShowUi(true)}
            onError={() => {
              // no 3D (WebGL off, or the scene failed to load): still show the page
              setReady(true);
              setShowUi(true);
            }}
          />
          <div className="vig" aria-hidden="true" />
          <div className={showUi ? 'ui on' : 'ui'}>
            <Hero onHover={hover} onFocusChange={(on) => valleyRef.current?.setHover(on)} />
            <div className="corner">
              <span>Scroll to explore</span>
              <i />
              <SoundToggle on={soundOn} onToggle={toggleSound} />
            </div>
          </div>
          <Loader done={ready} />
        </div>
        <div className="sections">
          <Flowers />
          <Weddings />
          <About />
          <Journal />
          <Enquire />
        </div>
      </main>
      {/* keeps a mute button in reach while the sound is playing further down the page */}
      {soundOn && !heroVisible && (
        <div className="floating-sound">
          <SoundToggle on={soundOn} onToggle={toggleSound} />
        </div>
      )}
      <Footer />
    </div>
  );
}
