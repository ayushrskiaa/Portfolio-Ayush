import { ArrowUpRight, Plus } from "lucide-react";
import { projects } from "@/data/profile";
import styles from "./Projects.module.css";

const art = [
  [
    "Encrypted secrets manager",
    "#81fdd3",
    "Local vault",
    "Secrets stay on this device",
  ],
  [
    "AI observability",
    "#bc9dff",
    "Tool activity",
    "Claude Code · Live session",
  ],
  ["Restaurant operations", "#ffb881", "Orders", "Kitchen queue"],
  [
    "Offline police report writer",
    "#74caff",
    "Transliteration",
    "Offline · Hindi",
  ],
];
function Preview({ index: i }: { index: number }) {
  const [, ink, title, subtitle] = art[i];
  return (
    <svg aria-hidden viewBox="0 0 520 260">
      <defs>
        <radialGradient id={"ambient" + i} cx=".55" cy=".9" r=".9">
          <stop stopColor={ink} stopOpacity=".54" />
          <stop offset="1" stopColor={ink} stopOpacity=".07" />
        </radialGradient>
      </defs>
      <rect width="520" height="260" fill="#051020" />
      <rect width="520" height="260" fill={"url(#ambient" + i + ")"} />
      <g className={styles.sprite} fill="#f3faff">
        <rect
          x="51"
          y="37"
          width="418"
          height="255"
          rx="17"
          fill="#0a1323"
          stroke={ink}
          strokeOpacity=".5"
        />
        <text x="78" y="78" fontSize="21" fontWeight="600">
          {title}
        </text>
        <text x="78" y="100" fontSize="13" fill="#a1b2c6">
          {subtitle}
        </text>
        <text x="442" y="76" fontSize="12" textAnchor="end" fill={ink}>
          Demo
        </text>
        {i === 0 &&
          ["DATABASE_URL", "STRIPE_KEY", "AUTH_TOKEN"].map((k, j) => (
            <g key={k} transform={"translate(78 " + (119 + 45 * j) + ")"}>
              <rect width="364" height="36" rx="6" fill={ink} opacity=".07" />
              <text x="12" y="23" fontFamily="monospace" fontSize="13">
                {k}
              </text>
              <text
                x="247"
                className="secrets"
                y="25"
                fill={ink}
                letterSpacing="3"
              >
                ••••••••
              </text>
            </g>
          ))}
        {i === 1 && (
          <g>
            {[0, 1, 2, 3].map((j) => (
              <path
                key={j}
                d={"M78 " + (122 + j * 34) + "h364"}
                stroke="#fff2"
              />
            ))}
            {Array.from({ length: 46 }, (_, j) => {
              const h =
                14 +
                ((j * 73) % 29) +
                Math.sin(j * 0.5) * 12 +
                Math.pow(Math.sin(j * 0.26), 6) * 58;
              return (
                <rect
                  key={j}
                  className="sample"
                  style={{ animationDelay: -j * 0.21 + "s" }}
                  x={78 + j * 8}
                  y={224 - h}
                  width="5"
                  height={h}
                  rx="2"
                  fill={ink}
                  opacity={0.4 + h / 180}
                />
              );
            })}
          </g>
        )}
        {i === 2 &&
          ["Preparing", "Ready", "Served"].map((k, j) => (
            <g
              className="ticket"
              style={{ animationDelay: j * 0.18 + "s" }}
              key={k}
              transform={"translate(" + (78 + j * 125) + " 122)"}
            >
              <rect width="114" height="108" rx="9" fill="#172234" />
              <text
                x="13"
                y="26"
                fill={j === 1 ? "#73eabf" : ink}
                fontSize="13"
              >
                {k}
              </text>
              <text x="13" y="60" fontSize="19">
                Table {j + 3}
              </text>
              <text x="13" y="88" fontSize="14" fill="#a1b2c6">
                {j + 2} items
              </text>
            </g>
          ))}
        {i === 3 && (
          <>
            <text x="78" y="146" fontSize="19">
              ghatna ka vivaran
            </text>
            <path d="M78 169H442" stroke="#fff3" />
            <text
              className="translation"
              x="78"
              y="215"
              fontSize="25"
              fill={ink}
            >
              घटना का विवरण
            </text>
          </>
        )}
      </g>
    </svg>
  );
}
export default function Projects() {
  return (
    <section className={"wrap " + styles.work} id="work">
      <div className="shellPanel">
        <h2>Selected projects</h2>
        <div className="animal" id="shell" aria-hidden />
      </div>
      <div className={styles.grid}>
        {projects.map((project, i) => (
          <details key={project.repoUrl} className={styles.project}>
            <summary>
              <Preview index={i} />
              <strong>
                {i === 3 ? "Hinglish → Hindi" : project.title.split(" — ")[0]}
                <Plus aria-hidden size={23} />
              </strong>
              <span>{art[i][0]}</span>
            </summary>
            <p>{project.description}</p>
            <small>{project.stack.join(" · ")}</small>
            <div className={styles.links}>
              {project.liveUrl && (
                <a href={project.liveUrl} target="_blank" rel="noreferrer">
                  Live app <ArrowUpRight size={16} />
                </a>
              )}
              <a href={project.repoUrl} target="_blank" rel="noreferrer">
                GitHub <ArrowUpRight size={16} />
              </a>
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
