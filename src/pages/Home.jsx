import { useEffect, useRef, useState } from 'react';
import Header from '../components/Header.jsx';
import Hero from '../components/Hero.jsx';
import Loader from '../components/Loader.jsx';
import SoundToggle from '../components/SoundToggle.jsx';
import Valley from '../components/Valley.jsx';
import { createAudio } from '../scene/createAudio.js';

export default function Home() {
  const [ready, setReady] = useState(false);
  const [showUi, setShowUi] = useState(false);
  const [soundOn, setSoundOn] = useState(false);
  const valleyRef = useRef(null);
  const audioRef = useRef(null);
  if (audioRef.current === null) audioRef.current = createAudio();

  // stop the sound when leaving the home page
  useEffect(() => () => audioRef.current.destroy(), []);

  // the home page is a fixed full-screen scene, so the page itself must not scroll
  useEffect(() => {
    document.documentElement.classList.add('is-home');
    return () => document.documentElement.classList.remove('is-home');
  }, []);

  // hovering the arrow pauses the flight, scatters the flowers and muffles the sound
  const hover = (on) => {
    valleyRef.current?.setHover(on);
    audioRef.current.muffle(on);
  };

  return (
    <>
      <Valley
        valleyRef={valleyRef}
        onReady={() => setReady(true)}
        onIntroDone={() => setShowUi(true)}
        onError={() => {
          // no 3D (WebGL off, or the scene failed to load): still show the page
          setReady(true);
          setShowUi(true);
        }}
      />
      <div className="vig" aria-hidden="true" />
      <div className="grain" aria-hidden="true" />
      <div className={showUi ? 'ui on' : 'ui'}>
        <Header />
        <Hero onHover={hover} onFocusChange={(on) => valleyRef.current?.setHover(on)} />
        <div className="corner">
          <span>Scroll to wander</span>
          <i />
          <SoundToggle on={soundOn} onToggle={() => setSoundOn(audioRef.current.toggle())} />
        </div>
      </div>
      <Loader done={ready} />
    </>
  );
}
