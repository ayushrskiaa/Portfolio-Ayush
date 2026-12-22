"use client";
import { useState, type CSSProperties } from "react";
import styles from "./Bubbles.module.css";

// The accessible button name doubles as the visible label for each logo.
const tech: Record<string, [string, string]> = {
  Django: [
    "django-icon",
    "The Python framework behind the backend services I work on at Rupeeflo.",
  ],
  Python: [
    "python",
    "From Django services to scripts that automate radar image analysis at ISRO.",
  ],
  "Node.js": [
    "nodejs-icon",
    "The runtime behind VaultEnv’s command-line interface and Zener’s inspection APIs.",
  ],
  Express: [
    "express",
    "Routes inspection requests to the right backend handlers at Zener.",
  ],
  FastAPI: ["fastapi-icon", "The Python API framework behind Claude Monitor."],
  REST: [
    "rest",
    "Zener’s inspection tools use REST endpoints to capture inspection data.",
  ],
  WebSockets: [
    "websocket",
    "Keep Claude Monitor connected so new tool calls appear without a page refresh.",
  ],
  React: [
    "react",
    "I built reusable components for Rupeeflo’s internal operations and partner portals.",
  ],
  TypeScript: [
    "typescript",
    "Adds type checks to the data passing between UI components and APIs.",
  ],
  "Next.js": [
    "nextjs-icon",
    "Renders this portfolio’s content and loads its interactive ocean in the browser.",
  ],
  JavaScript: [
    "javascript",
    "Powers the VaultEnv CLI and the Orderlytics restaurant dashboard.",
  ],
  Redux: [
    "redux",
    "Keeps shared application state predictable across React screens.",
  ],
  "Tailwind CSS": [
    "tailwindcss-icon",
    "Utility classes for building responsive layouts with consistent spacing.",
  ],
  Figma: [
    "figma",
    "I turned user interviews at DataPlay into screens for three engineering teams.",
  ],
  Supabase: [
    "supabase-icon",
    "Part of the backend stack for Rupeeflo’s internal APIs.",
  ],
  MongoDB: [
    "mongodb-icon",
    "Stores inspection data for Zener’s maritime software.",
  ],
  MySQL: [
    "mysql-icon",
    "Relational storage for structured data and SQL queries.",
  ],
  SQLite: ["sqlite", "Local database storage for Claude Monitor’s event data."],
  Firebase: [
    "firebase-icon",
    "Managed services for app data and authentication.",
  ],
  TinyDB: [
    "tinydb",
    "Keeps report data available offline in the Hinglish writing tool.",
  ],
  Docker: [
    "docker-icon",
    "Packages applications with their runtime dependencies in containers.",
  ],
  AWS: [
    "aws",
    "Cloud computing, networking and storage for deployed services.",
  ],
  Kubernetes: [
    "kubernetes",
    "Coordinates containers across machines and manages rolling updates.",
  ],
  "GitHub Actions": [
    "github-actions",
    "Runs automated checks and deployment workflows from a GitHub repository.",
  ],
  Linux: [
    "linux",
    "The operating system behind shell workflows and server administration.",
  ],
  Git: [
    "git-icon",
    "Tracks changes across branches and keeps code review history accessible.",
  ],
  Vercel: [
    "vercel-icon",
    "Hosts the VaultEnv dashboard and Claude Monitor’s web interface.",
  ],
};

export default function Bubbles({
  items,
  example,
}: {
  items: string[];
  example: string;
}) {
  const [active, select] = useState("");
  return (
    <>
      <ul className={styles.pool}>
        {items.map((name, i) => {
          const [id] = tech[name];
          const light = [
            "websocket",
            "express",
            "vercel-icon",
            "aws",
            "tinydb",
            "mysql-icon",
          ].includes(id);
          return (
            <li key={name}>
              <button
                type="button"
                className={styles.tool}
                aria-pressed={active === name}
                style={
                  {
                    "--lag": -(i * 1.37 + 0.4) + "s",
                    "--period": 4.2 + ((i * 7) % 5) * 0.54 + "s",
                  } as CSSProperties
                }
                onClick={() => select(active === name ? "" : name)}
                onKeyDown={(e) => {
                  if (e.key === "Escape") select("");
                }}
              >
                <span className={styles.drift} aria-hidden>
                  <span className={styles.orb}>
                    <span
                      className={styles.logo}
                      style={{
                        backgroundImage:
                          "url(/tech/" +
                          id +
                          (id === "tinydb" ? ".png" : ".svg") +
                          ")",
                        filter: light ? "brightness(0) invert(1)" : undefined,
                      }}
                    />
                  </span>
                  {active === name && (
                    <span className={styles.splash}>
                      {Array.from({ length: 8 }, (_, j) => (
                        <i key={j} style={{ rotate: j * 45 + "deg" }} />
                      ))}
                    </span>
                  )}
                </span>
                <span>{name}</span>
              </button>
            </li>
          );
        })}
      </ul>
      <p aria-live="polite" aria-atomic="true">
        {active ? (
          <>
            <strong className={styles.selected}>{active}</strong>{" "}
            {tech[active][1]}
          </>
        ) : (
          example
        )}
      </p>
    </>
  );
}
