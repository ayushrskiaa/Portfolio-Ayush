"use client";
import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  ArrowDown,
  FileText,
  Sun,
  Moon,
  Menu,
  X,
  MapPin,
} from "lucide-react";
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
  const [night, setNight] = useState(false),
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
    <section
      id="top"
      className={night ? "hero night" : "hero"}
      onKeyDown={(e) => {
        if (e.key === "Escape") setOpen(false);
      }}
    >
      <div className="land" aria-hidden="true">
        <div className="sky" />
        <div className="meteor" />
        {Array.from({ length: 32 }, (_, i) => (
          <b
            key={i}
            style={{
              left: 60 + ((i * 17) % 39) + "%",
              bottom: 10 + ((i * 13) % 20) + "%",
              animationDelay: -i * 0.7 + "s",
            }}
          />
        ))}
      </div>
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
        <p>
          Software engineer at <a href="https://rupeeflo.com">Rupeeflo</a>. I
          build Django services and customer-facing features for web and mobile.
        </p>
        <div className="actions">
          <a href="#experience">
            Explore my work <ArrowDown size={18} />
          </a>
          <a href={heroContent.ctaThird.href} target="_blank" rel="noreferrer">
            <FileText size={17} /> Résumé
          </a>
        </div>
      </div>
      <div className="wrap horizon">
        <span>
          <MapPin size={16} /> Bengaluru, IN <em>/</em> {time}
        </span>
        <button
          onClick={() => setNight(!night)}
          aria-label="Night scene"
          aria-pressed={night}
        >
          {night ? <Moon size={17} /> : <Sun size={17} />}{" "}
          {night ? "Night" : "Dusk"} <i />
        </button>
      </div>
    </section>
  );
}
