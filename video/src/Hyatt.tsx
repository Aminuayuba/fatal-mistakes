import {
  Composition,
  Sequence,
  Html5Audio,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { ink, steel, white, gold } from "./Composition";
import tracks from "./hyatt.json";
import type { Caption } from "@remotion/captions";
const red = "#ed6744",
  deep = "#091e30",
  sea = "#19556a",
  sky = "#e4f3ef";
const range = (n: number) => Array.from({ length: n }, (_, i) => i);
const p = (t: number, d = 1) => Math.min(1, Math.max(0, t / d));
const label = (
  s: string,
  x: number,
  y: number,
  size = 46,
  fill = white,
  anchor: "start" | "middle" | "end" = "middle",
) => (
  <text
    x={x}
    y={y}
    textAnchor={anchor}
    fontWeight={700}
    fontSize={size}
    fill={fill}
  >
    {s}
  </text>
);
const title = (s: string, color = white) => (
  <g>
    <text
      x={96}
      y={80}
      fontSize={22}
      fontWeight={700}
      letterSpacing={4}
      fill={color}
    >
      HYATT REGENCY / KANSAS CITY
    </text>
    {label(s, 92, 158, 68, color, "start")}
  </g>
);
const field = (fill: string) => <rect width={1920} height={1080} fill={fill} />;
function Subtitles({ track, t }: { track: Caption[]; t: number }) {
  const ms = t * 1000;
  const caption = track.find(
    ({ startMs, endMs }) => startMs <= ms && ms < endMs,
  );
  if (!caption) return null;
  const lines = caption.text.split("\n");
  return (
    <g>
      <rect y={906} width={1920} height={174} fill="#050d14" />
      {lines.map((line, i) => (
        <text
          key={i}
          x={960}
          y={lines.length === 1 ? 1002 : 970 + i * 62}
          fontSize={53}
          fontWeight={700}
          textAnchor="middle"
          fill="#fff"
        >
          {line}
        </text>
      ))}
    </g>
  );
}

function lobby(t: number, fall: number, night: boolean, crowd: boolean) {
  return (
    <>
      {field(deep)}
      {range(13).map((i) => (
        <g key={i} transform={`translate(${i * 154 - 38} 0)`}>
          <rect width={142} height={800} fill={ink} />
          {range(5).map((j) => (
            <rect
              key={j}
              x={14}
              y={j * 158 + 22}
              width={115}
              height={119}
              fill={(i + j * 3) % 7 === 0 ? "#967453" : sea}
            />
          ))}
        </g>
      ))}
      <path d="M0 810H1920V906H0" fill={steel} />
      {range(14).map((i) => (
        <path
          key={i}
          d={`M${i * 150} 810l${(i - 6) * 35} 96`}
          stroke={ink}
          strokeWidth={4}
        />
      ))}
      {[0, 1].map((i) => {
        const y = (i ? 599 : 321) + (i ? 159 : 329) * fall;
        return (
          <g
            key={i}
            transform={`translate(0 ${y}) rotate(${Math.sin(fall * Math.PI) * 3} 700 0)`}
          >
            {[245, 720, 1195].map((x) => (
              <path
                key={x}
                d={`M${x} ${i ? -226 : -900}V0`}
                stroke={steel}
                strokeWidth={9}
                opacity={1 - fall}
              />
            ))}
            {crowd &&
              range(9).map((j) => (
                <g
                  key={j}
                  transform={`translate(${134 + j * 133} -4)`}
                  fill={white}
                >
                  <circle cy={-69} r={11} />
                  <path d="M-12 0V-54H12V0" />
                </g>
              ))}
            {deck(60, 1260)}
            {night && label(i ? "2" : "4", 102, 32, 34, ink)}
          </g>
        );
      })}
      {night && (
        <g transform="translate(1370 456)">
          {deck(0, 500)}
          {label("3", 40, 32, 34, ink)}
        </g>
      )}
      {crowd && (
        <>
          {range(16).map((i) => (
            <g
              key={i}
              transform={`translate(${110 + i * 112} ${828 + (i % 2) * 38}) rotate(${Math.sin(t * 4 + i) * 8})`}
              stroke={ink}
              strokeWidth={13}
              strokeLinecap="round"
              fill={i % 2 ? red : gold}
            >
              <circle cy={-116} r={16} />
              <path d="M-22 0L0 -54L22 0M-29 -66L0 -91L34 -109" fill="none" />
              <path d="M-10 -90H10L16 -46H-16Z" />
              {i > 12 && (
                <path d="M0 -106L60 -121V-89Z" fill={gold} strokeWidth={5} />
              )}
            </g>
          ))}
          <circle
            cx={1620}
            cy={812}
            r={47}
            stroke={ink}
            strokeWidth={10}
            fill={white}
          />
        </>
      )}
      {night && (
        <>
          <rect width={1920} height={184} fill={deep} />
          {title(crowd ? "17 July 1981" : "7:05 PM")}
        </>
      )}
    </>
  );
}
function deck(x: number, w: number) {
  return (
    <g transform={`translate(${x} 0)`}>
      <rect y={-52} width={w} height={52} fill="#97cfce" opacity={0.55} />
      <path d={`M0 -52H${w}`} stroke={white} strokeWidth={7} />
      {range(11).map((i) => (
        <rect
          key={i}
          x={(i * (w - 6)) / 10}
          y={-52}
          width={6}
          height={52}
          fill={white}
        />
      ))}
      <rect width={w} height={42} fill={gold} />
      <rect y={42} width={w} height={10} fill={ink} />
    </g>
  );
}
function rods(x: number, split: number, highlight = false, load = 0) {
  const a = -84 * split,
    b = -a;
  return (
    <g transform={`translate(${x} 0)`}>
      <rect x={-300} width={600} y={224} height={30} fill={steel} />
      <path
        d={`M${a} 254V503 M${b} ${450 - 36 * split}V790`}
        stroke={white}
        strokeWidth={19}
      />
      {[440, 730].map((y, i) => (
        <g key={y} transform={`translate(0 ${y})`}>
          <rect
            x={-300}
            width={600}
            height={30}
            fill={sea}
            stroke={steel}
            strokeWidth={5}
          />
          <rect x={-300} width={600} height={8} fill={steel} />
          {label(i ? "2F" : "4F", -350, 29, 36)}
          <rect
            x={(i ? b : a) - 34}
            y={33}
            width={68}
            height={25}
            fill={highlight && !i ? red : gold}
          />
        </g>
      ))}
      <rect
        opacity={split}
        x={b - 34}
        y={412}
        width={68}
        height={25}
        fill={gold}
      />
      {load > 0 &&
        range(load).map((i) => (
          <path
            key={i}
            transform={`translate(${a + (i ? 64 : -64)} 292)`}
            d="M-9 0H9V85H28L0 126L-28 85H-9Z"
            fill={load === 2 ? red : gold}
          />
        ))}
    </g>
  );
}
function rope(changed: boolean, stress: boolean) {
  return (
    <>
      {field(deep)}
      {title(changed ? "One grip carries both" : "Two independent grips")}
      <path
        d={`M960 210V${changed ? 325 : 875}`}
        stroke={gold}
        strokeWidth={16}
      />
      {[0, 1].map((i) => (
        <g
          key={i}
          transform={`translate(960 ${270 + i * (changed ? 266 : 320)})`}
        >
          <circle cy={64} r={31} fill={white} />
          <path
            d="M0 117V180M0 174L-41 263M0 174L41 263M0 117L-70 65L-10 0M0 117L70 65L10 0"
            stroke={white}
            strokeWidth={26}
            strokeLinejoin="round"
            strokeLinecap="round"
            fill="none"
          />
          {[-1, 1].map((k) => (
            <g key={k}>
              {i === 1 && changed && (
                <path
                  d={`M${k * 11} 0H${k * 41}`}
                  stroke={white}
                  strokeWidth={22}
                />
              )}
              <circle
                cx={k * (i && changed ? 41 : 16)}
                r={17}
                fill={!i && stress ? red : gold}
              />
            </g>
          ))}
        </g>
      ))}
    </>
  );
}
function chart(t: number, c: number[]) {
  return (
    <>
      {field(ink)}
      {title("How much could it hold?")}
      {[
        "Building code requirement",
        "Original design capacity",
        "Load at collapse",
      ].map((s, i) => {
        const v = [100, 60, 31][i],
          a = p(t - [0, c[1], c[4]][i], 0.9);
        return (
          <g
            key={s}
            transform={`translate(210 ${290 + i * 211})`}
            opacity={p(a, 0.25)}
          >
            {label(s, 0, 0, 40, white, "start")}
            <rect y={26} width={1260} height={65} fill={deep} />
            <rect
              y={26}
              width={(1260 * a * v) / 100}
              height={65}
              fill={[steel, gold, red][i]}
            />
            {label((i ? "≈ " : "") + v + "%", 1510, 79, 58, white, "end")}
          </g>
        );
      })}
      {t >= c[3] && t < c[4] && label("≈ 2× load", 1240, 579, 41, red)}
    </>
  );
}
function failure(t: number, c: number[]) {
  const bend = p(t - c[3], 1.6),
    pull = p(t - c[3] - 1.6, 1.6) ** 2;
  if (t < c[4])
    return (
      <>
        {field(sky)}
        {title("Inside the box beam", ink)}
        <g transform={`translate(0 ${pull * 630})`}>
          {[-1, 1].map((k) => (
            <path
              key={k}
              transform={`translate(960 0) scale(${k} 1)`}
              d={`M${33 + 110 * p(pull - 0.25, 0.18)} 343H470V715H245Q150 715 ${33 + p(pull, 0.08) * 108} ${715 - bend * 83}`}
              stroke={ink}
              strokeWidth={38}
              fill="none"
            />
          ))}
          {[-1, 1].map((k) => (
            <path
              key={k}
              transform={`translate(960 0) scale(${k} 1)`}
              d={`M245 715Q150 715 ${33 + p(pull, 0.08) * 108} ${715 - bend * 83}`}
              stroke={red}
              opacity={bend}
              strokeWidth={38}
              fill="none"
            />
          ))}
        </g>
        <g transform={`translate(960 ${734 - bend * 83})`}>
          <rect x={-22} y={-535} width={44} height={665} fill={sea} />
          {range(9).map((i) => (
            <path
              key={i}
              d={`M-22 ${i * 15}l44 -8`}
              stroke={ink}
              strokeWidth={5}
            />
          ))}
          <rect x={-104} width={208} height={22} fill={red} />
          <path
            d="M-72 22H72V89H-72Z"
            fill={gold}
            stroke={ink}
            strokeWidth={6}
          />
          <path d="M-38 24V86M38 24V86" stroke={ink} strokeWidth={5} />
        </g>
      </>
    );
  return (
    <>
      {field(deep)}
      {title(t < c[5] ? "A chain of failures" : "The investigation")}
      <g opacity={1 - p(t - c[5], 1.2)}>
        <rect x={170} y={565} width={1580} height={67} fill={steel} />
        {range(6).map((i) => (
          <g key={i} transform={`translate(${260 + i * 280} 0)`}>
            <path d="M0 257V713" stroke={white} strokeWidth={16} />
            <circle
              cy={632}
              r={47}
              fill={t - c[4] > [4, 2, 0, 1, 3, 5][i] * 0.58 ? red : gold}
            />
            <rect x={-28} y={619} width={56} height={26} fill={ink} />
          </g>
        ))}
      </g>
      <rect
        width={1920}
        height={1080}
        fill="#030b10"
        opacity={p(t - c[5], 1.2)}
      />
      {t >= c[6] && label("The design", 960, 502, 125, gold)}
    </>
  );
}
function location(t: number) {
  return (
    <>
      {field(sky)}
      {title("17 July 1981", ink)}
      <g transform={`translate(960 485) scale(${0.87 + 0.13 * p(t, 4)})`}>
        <path d="M-900 -102H-206V245H-900Z" fill={steel} />
        <path
          d="M-265 -274L167 -274L183 -216L229 -175L212 -125L280 -52L259 10L315 83L310 132L369 173L320 295H240L266 244H-207V-75L-242 -116L-219 -141Z"
          fill={sea}
          stroke={white}
          strokeWidth={8}
        />
        {label("KANSAS", -556, 106, 36, ink)}
        {label("MISSOURI", 47, 106, 36)}
        <circle
          cx={-196}
          cy={-71}
          r={28 + 13 * Math.sin(t * 5)}
          fill={gold}
          opacity={0.5}
        />
        <circle cx={-196} cy={-71} r={14} fill={gold} />
        <path
          d="M-196 -71L-365 -180H-760"
          stroke={ink}
          strokeWidth={5}
          fill="none"
        />
        {label("Kansas City", -566, -207, 55, ink)}
      </g>
    </>
  );
}
function shot(i: number, t: number, c: number[], end: number) {
  if (i === 0) {
    const fall = p((t + 0.22) / 1.85) ** 2 * (1 - p(t - end + 2.5, 2.15));
    return (
      <>
        {lobby(t, fall, false, false)}
        {t > 1.45 && t < end - 2.5 && (
          <g opacity={p(t - 1.45, 0.3)}>
            <rect width={1920} height={570} fill={deep} opacity={0.82} />
            {label("114 KILLED", 960, 377, 210, gold)}
          </g>
        )}
      </>
    );
  }
  if (i === 1)
    return t < c[1]
      ? location(t)
      : lobby(t, p(t - c[7] - 2.35, 1.55) ** 2, true, t < c[7]);
  if (i === 2 && t >= c[5]) return rope(false, false);
  if (i === 3 && t >= c[6] && t < c[8]) return rope(true, t >= c[7]);
  if (i <= 3) {
    const load = i === 3 && t >= c[8] ? (t > c[8] + 1.7 ? 2 : 1) : 0;
    const split = load ? load - 1 : i === 2 ? 0 : p(t - c[1] - 2, 1.3);
    return (
      <>
        {field(deep)}
        {title(
          load
            ? "Fourth floor connection"
            : i === 2
              ? "The original plan"
              : "The construction change",
        )}
        {rods(660, split, load === 2, load)}
        {load ? (
          label(
            load === 1 ? "1×" : "≈ 2×",
            1390,
            548,
            174,
            load === 1 ? gold : red,
          )
        ) : (
          <>
            {label(split ? "Two rods" : "One rod", 1390, 413, 81, gold)}
            {label(
              i === 2
                ? "One nut per floor"
                : split
                  ? "Offset at the fourth floor"
                  : "Continuous steel",
              1390,
              511,
              44,
            )}
            {(i === 2 ? t >= c[2] : t >= c[2] && t < c[4]) &&
              [0, 1].map((j) => (
                <g key={j} opacity={i === 3 && Number(t >= c[3]) !== j ? 0 : 1}>
                  <circle
                    cx={660 + (j ? 84 : -84) * split}
                    cy={485 + j * 290}
                    r={56 + 5 * Math.sin(t * 5)}
                    fill="none"
                    stroke={red}
                    strokeWidth={6}
                  />
                </g>
              ))}
          </>
        )}
      </>
    );
  }
  if (i === 4) return chart(t, c);
  if (i === 5) return failure(t, c);
  if (t >= c[5])
    return (
      <>
        {field(deep)}
        {title("Can you spot the difference?")}
        {rods(505, 0)}
        {rods(1420, 1)}
        {label("Original", 505, 866, 42, gold)}
        {label("Revised", 1420, 866, 42, gold)}
      </>
    );
  const step = c.slice(2, 5).filter((v) => t >= v).length;
  return (
    <>
      {field(ink)}
      {range(31).map((j) => (
        <path
          key={j}
          d={`M${j * 64} 0v906M0 ${j * 64}h1920`}
          stroke={steel}
          opacity={0.11}
        />
      ))}
      {title("Checking the change")}
      {rods(603, 1)}
      {t > 0.8 && (
        <g transform="translate(1380 330) rotate(-8)">
          <rect
            x={-250}
            y={-70}
            width={500}
            height={130}
            stroke={gold}
            strokeWidth={9}
            fill="none"
          />
          {label("APPROVED", 0, 21, 75, gold)}
        </g>
      )}
      {t >= c[1] && (
        <>
          <path d="M715 472L865 570" stroke={red} strokeWidth={7} />
          <circle cx={901} cy={596} r={62} fill={red} />
          {label("?", 901, 625, 84)}
        </>
      )}
      {["Trace the force", "Check small changes", "Verify before approval"].map(
        (s, j) => (
          <g key={s} opacity={p(t - c[j + 2], 0.45)}>
            {label("0" + (j + 1), 1100, 548 + j * 100, 37, gold)}
            {label(
              s,
              1170,
              548 + j * 100,
              46,
              j + 1 === step ? white : steel,
              "start",
            )}
          </g>
        ),
      )}
    </>
  );
}
const Scene = ({ index }: { index: number }) => {
  const { fps } = useVideoConfig(),
    t = useCurrentFrame() / fps;
  const { frames, cues, captions } = tracks[index];
  return (
    <svg width={1920} height={1080} fontFamily="Arial, sans-serif">
      {shot(index, t, cues, frames / fps)}
      <rect y={906} width={1920} height={174} fill="#050d14" />
      <Subtitles track={captions} t={t} />
    </svg>
  );
};
const names = [
  "The collapse",
  "The night",
  "The original plan",
  "The change",
  "Weak from the start",
  "The failure",
  "The lesson",
];
const duration = (count: number) =>
  tracks.slice(0, count).reduce((n, s) => n + s.frames, 0);
const Hyatt = () => (
  <>
    {tracks.map(({ frames }, index) => (
      <Sequence
        key={index}
        name={names[index]}
        from={duration(index)}
        durationInFrames={frames}
      >
        <Html5Audio src={staticFile(`video2/0${index + 1}.mp3`)} />
        <Scene index={index} />
      </Sequence>
    ))}
  </>
);
export const HyattComposition = () => (
  <Composition
    id="Hyatt"
    width={1920}
    height={1080}
    fps={30}
    durationInFrames={duration(7)}
    component={Hyatt}
  />
);
