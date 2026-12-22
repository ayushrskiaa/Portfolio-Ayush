"use client";
import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  ArrowDown,
  FileText,
  Pause,
  Play,
  Waves,
  Menu,
  X,
  MapPin,
} from "lucide-react";
import Ocean from "./Ocean";
import { heroContent } from "@/data/profile";

function Sound() {
  const ctx = useRef<AudioContext | null>(null);
  const [playing, set] = useState(false);
  useEffect(
    () => () => {
      void ctx.current?.close();
    },
    [],
  );
  async function toggle() {
    if (!ctx.current) {
      const ac = (ctx.current = new AudioContext());
      const echo = ac.createDelay();
      echo.delayTime.value = 0.49;
      const feedback = ac.createGain();
      feedback.gain.value = 0.38;
      echo.connect(feedback).connect(echo);
      feedback.connect(ac.destination);
      [146.83, 220, 293.66, 369.99, 440, 554.37, 659.25, 880].forEach(
        (hz, i) => {
          const tone = ac.createOscillator(),
            gain = ac.createGain(),
            pulse = ac.createOscillator(),
            depth = ac.createGain();
          tone.frequency.value = hz;
          pulse.frequency.value = 0.04 + i * 0.019;
          gain.gain.value = depth.gain.value = 0.023 / (1 + i * 0.38);
          pulse.connect(depth).connect(gain.gain);
          tone.connect(gain).connect(echo);
          pulse.start();
          tone.start();
        },
      );
    }
    if (playing) await ctx.current.suspend();
    else await ctx.current.resume();
    set(!playing);
  }
  return (
    <button
      className="audio"
      onClick={toggle}
      aria-label="Ambient sound"
      aria-pressed={playing}
    >
      {[6, 15, 10, 19, 8].map((n) => (
        <i key={n} style={{ height: n, animationDelay: -n * 0.12 + "s" }} />
      ))}
    </button>
  );
}
export default function Hero() {
  const [mode, setMode] = useState(0),
    [paused, setPaused] = useState(false),
    [open, setOpen] = useState(false);
  const [time, setTime] = useState("");
  useEffect(() => {
    const clock = new Intl.DateTimeFormat("en-US", {
      timeZone: "Asia/Kolkata",
      hour: "2-digit",
      minute: "2-digit",
    });
    function tick() {
      setTime(clock.format(new Date()));
    }
    tick();
    const timer = setInterval(tick, 10000);
    return () => clearInterval(timer);
  }, []);
  return (
    <>
      <Ocean mode={mode} paused={paused} />
      <section
        id="top"
        className="hero"
        onKeyDown={(e) => {
          if (e.key === "Escape") setOpen(false);
        }}
      >
        <header className="wrap">
          <a href="#top" aria-label="Ayush Kumar home" className="mark" />
          <nav className={open ? "show" : ""} onClick={() => setOpen(false)}>
            <a href="#experience">Experience</a>
            <a href="#work">Projects</a>
            <a href="#about">About</a>
          </nav>
          <Sound />
          <a className="talk" href="#contact">
            Let’s talk <ArrowUpRight size={17} />
          </a>
          <button
            aria-label="Menu"
            aria-expanded={open}
            className="menu"
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </header>
        <div className="wrap intro">
          <div className="status">
            <i /> Open to SDE 2 roles
          </div>
          <h1>
            Ayush Kumar<span>.</span>
          </h1>
          <h2>UI designer &amp; software engineer</h2>
          <p>
            At <a href="https://rupeeflo.com">Rupeeflo</a>, I build
            customer-facing web and mobile experiences and the Django services
            behind them.
          </p>
          <div className="actions">
            <a href="#experience">
              Explore my work <ArrowDown size={18} />
            </a>
            <a
              href={heroContent.ctaThird.href}
              target="_blank"
              rel="noreferrer"
            >
              <FileText size={17} /> Résumé
            </a>
          </div>
          <div className="proof">
            <span>30% faster page loads</span> at Zener · React + Node.js
          </div>
        </div>
        <div className="wrap horizon">
          <span>
            <MapPin size={16} /> Bengaluru, IN <em>/</em> {time}
          </span>
          <div className="controls">
            <button
              onClick={() => setMode((mode + 1) % 3)}
              aria-label="Change bioluminescence"
            >
              <Waves size={17} />
              {["Moonlight", "Sunset", "Lagoon"][mode]}
            </button>
            <button
              onClick={() => setPaused(!paused)}
              aria-label={paused ? "Play animation" : "Pause animation"}
            >
              {paused ? <Play size={16} /> : <Pause size={16} />}
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
