import { ArrowUpRight, Plus } from "lucide-react";
import { projects } from "@/data/profile";
import styles from "./Projects.module.css";

const art = [
  {
    label: "Encrypted secrets manager",
    sky: ["#252447", "#a7658f", "#ffc578"],
    pixels: [
      "......#######.....",
      ".....#wwwwwwy#....",
      "....#wwyyyyyyo#...",
      "....#wy#####yo#...",
      "....#wy#...#yo#...",
      "....#yo#...#oo#...",
      "..###############.",
      ".#wwwwwwwwwwwwyyo#",
      ".#wyyyyyyyyyyyyyo#",
      ".#wyoyyy###yyyoyo#",
      ".#wyyyy#####yyyyo#",
      ".#wyyyy#####yyyyo#",
      ".#yyyyyy###yyyyyo#",
      ".#yyyyyy###yyyyoo#",
      ".#yoyyy#####yoyoo#",
      ".#ooooooooooooooo#",
      "..###############.",
    ],
  },
  {
    label: "Live Claude Code activity",
    sky: ["#171c48", "#635fa5", "#89e2df"],
    pixels: [
      ".################.",
      "#wwwwwwwwwwwwwwwy#",
      "#wyyyyyyyyyyyyyyo#",
      "#wy############yo#",
      "#wy#ddddd#dddd#yo#",
      "#wy#dddddcdddd#yo#",
      "#wy#ddcddcdddd#yo#",
      "#wy#dcdcdcdddd#yo#",
      "#wy#cccdcdcdcc#yo#",
      "#wy#dddddddcd#yo#",
      "#wy############yo#",
      "#wyyyyyyyyyyyyyyo#",
      "#wy###yyyyyyyygyo#",
      "#oooooooooooooooo#",
      ".################.",
      "......#oooo#......",
      "....##yyyyyy##....",
      "...############...",
    ],
  },
  {
    label: "Restaurant orders and payments",
    sky: ["#372144", "#ac4866", "#ff995e"],
    pixels: [
      "......######......",
      "....##wwyyyy##....",
      "..##wwyyyyywyy##..",
      ".#wwyywyywyyyyyo#.",
      ".#wyyyyyyyyywyyom#",
      "#yyyyyyyyyyyyyooo#",
      "#oooooooooooooomm#",
      ".################.",
      "#ggccgggccgggccgg#",
      ".##gg###ggg###gg#.",
      "#rrrrrrrrrrrrrrro#",
      ".#yyyyyyyyyyyyyy#.",
      "#mmmyyyymmmmyymmm#",
      "#mmmmmymmmmmmmmmm#",
      ".################.",
      ".#yyyyyyyyyyyyyo#.",
      "..#ooooooooooom#..",
      "...############...",
    ],
  },
  {
    label: "Offline police report writing",
    sky: ["#19264a", "#4b739f", "#f7b1a9"],
    pixels: [
      "...############...",
      "...#wwwwwwwwwy#...",
      "...#woooooowwy#...",
      "...#wwwwwwwwwy#...",
      "...#wooooooooy#...",
      "...#wwwwwwwwwy#...",
      "...#woooowwwwy#...",
      ".###wwwwwwwwwy###.",
      "#dd############dd#",
      ".#cccccccccccccg#.",
      ".#cggggggggggggd#.",
      ".#gdwdwdwdwdwdwd#.",
      "#cddddddddddddddg#",
      "#gdwdwdwdwdwdwdwd#",
      "#gddddwwwwwwddddg#",
      "#gggggggggggggggd#",
      ".################.",
    ],
  },
];

const colors: Record<string, string> = {
  "#": "#151529",
  w: "#fff8db",
  y: "#ffbe67",
  o: "#d36a45",
  d: "#313556",
  g: "#389488",
  c: "#8bf6d6",
  r: "#fe6041",
  m: "#703444",
};

function Sprite({ index }: { index: number }) {
  const { sky, pixels } = art[index];
  const id = "sky-" + index;
  return (
    <svg aria-hidden="true" viewBox="0 0 108 46" shapeRendering="crispEdges">
      <defs>
        <linearGradient id={id} x2="0" y2="1">
          {sky.map((color, i) => (
            <stop key={color} offset={i / 2} stopColor={color} />
          ))}
        </linearGradient>
      </defs>
      <path fill={`url(#${id})`} d="M0 0H108V46H0Z" />
      {Array.from({ length: 34 }, (_, i) => (
        <rect
          key={i}
          x={(i * 73 + index * 9) % 108}
          y={1 + ((i * i * 7 + index * 11 + i) % 28)}
          width=".5"
          height=".5"
          fill="#fff3de"
          opacity=".7"
        />
      ))}
      <path
        fill="#fff8db"
        d="M18 12h1v1h1v1h-1v1h-1v-1h-1v-1h1zM84 24h1v1h1v1h-1v1h-1v-1h-1v-1h1z"
      />
      <path
        fill="#fff0ce"
        opacity=".33"
        d="M0 26h11v-1h5v2h7v1H0zM79 17h9v-2h5v-1h7v2h8v2H79zM25 32h12v1H25z"
      />
      <path
        fill="#332451"
        opacity=".61"
        d="M0 26h4v2h4v2h4v2h5v2h6v-2h6v2h4v2h8v2h23v-2h8v-2h5v-2h4v-2h8v2h6v-3h3v-2h5v-2h5v21H0z"
      />
      <path
        fill="#19182f"
        d="M0 32h6v2h6v2h5v2h7v1h8v2h12v1h22v-1h7v-2h10v-1h7v-2h9v-3h5v-2h4v15H0z"
      />
      {[1, 5, 8, 13, 19, 26, 81, 90, 95, 101, 105].map((x) => (
        <path
          key={x}
          transform={`translate(${x} ${x < 10 || x > 98 ? 34 : 40}) scale(${0.4 + (x % 4) * 0.25})`}
          fill="#19182f"
          d="M0 1v-2h-3v-2h1v-2h1v-2h1v-3h1v3h1v2h1v2h1v2H1v2z"
        />
      ))}
      <g className={styles.sprite} transform="translate(36 5) scale(2)">
        {pixels.map((row, y) =>
          [...row].map(
            (key, x) =>
              key !== "." && (
                <rect
                  key={x}
                  x={x}
                  y={y}
                  width="1"
                  height="1"
                  fill={colors[key]}
                />
              ),
          ),
        )}
      </g>
    </svg>
  );
}

export default function Projects() {
  return (
    <section className={"wrap " + styles.work} id="work">
      <h2>Selected projects</h2>
      <div className={styles.grid}>
        {projects.map((project, i) => (
          <details key={project.repoUrl} className={styles.project}>
            <summary>
              <Sprite index={i} />
              <strong>
                {i === 3 ? "Hinglish → Hindi" : project.title.split(" — ")[0]}
                <Plus aria-hidden size={23} />
              </strong>
              <span>{art[i].label}</span>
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
