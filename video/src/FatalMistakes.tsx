import {
  Composition,
  Sequence,
  Html5Audio,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  random,
} from "remotion";
import {
  Section,
  Rig,
  Label,
  crackX,
  crackY,
  ink,
  steel,
  white,
  gold,
} from "./Composition";
import { getSectionTiming } from "./fatalMistakesTiming";
import type { Caption } from "@remotion/captions";
import subtitles from "./subtitles.json";
import { cues } from "./cues";

const red = "#ed6744",
  sky = "#e4f3ef",
  sea = "#19556a",
  deep = "#091e30";
const names = [
  "Cold open",
  "The well",
  "The cement",
  "The test",
  "The hidden influx",
  "The explosion",
  "The last barrier",
  "What the warnings teach",
];
type Props = Awaited<ReturnType<typeof getSectionTiming>>;
export const FatalMistakesComposition = () => (
  <Composition
    id="FatalMistakes"
    width={1920}
    height={1080}
    fps={30}
    component={Film}
    defaultProps={{ sections: [], durationInFrames: 1 } as Props}
    calculateMetadata={async () => {
      const props = await getSectionTiming(30);
      return { durationInFrames: props.durationInFrames, props };
    }}
  />
);
const Film = ({ sections }: Props) => (
  <>
    {sections.map(({ file, from, durationInFrames }, index) => (
      <Sequence
        key={file}
        from={from}
        durationInFrames={durationInFrames}
        name={names[index]}
      >
        <Html5Audio src={staticFile(file)} />
        <Scene index={index} />
      </Sequence>
    ))}
  </>
);
const range = (n: number) => Array.from({ length: n }, (_, i) => i);
const ramp = (x: number, d = 1) => Math.max(0, Math.min(1, x / d));
const ease = (x: number) => x * x * (3 - 2 * x);
const field = (fill: string) => <rect width={1920} height={1080} fill={fill} />;
function text(
  s: string,
  x: number,
  y: number,
  size = 46,
  fill = white,
  anchor: "start" | "middle" | "end" = "middle",
) {
  return (
    <text
      x={x}
      y={y}
      textAnchor={anchor}
      fontSize={size}
      fontWeight={700}
      fill={fill}
    >
      {s}
    </text>
  );
}
function heading(s: string, dark = false, size = 68) {
  const color = dark ? ink : white;
  return (
    <g>
      <text
        x={96}
        y={80}
        fontSize={22}
        fontWeight={700}
        letterSpacing={4}
        fill={color}
      >
        DEEPWATER HORIZON / MACONDO
      </text>
      {text(s, 92, 158, size, color, "start")}
    </g>
  );
}
// Each MP3 and its subtitle track use the same section-local clock.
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

type Shot = { t: number; c: number[]; end: number };
function Scene({ index }: { index: number }) {
  const { fps, durationInFrames } = useVideoConfig();
  const t = useCurrentFrame() / fps;
  const shot = [open, well, cement, test, influx, explosion, ram, lessons][
    index
  ];
  return (
    <svg
      width={1920}
      height={1080}
      fontFamily="Arial, sans-serif"
      style={{ background: "black" }}
    >
      <g transform={[1, 2, 4].includes(index) ? "scale(1 .84)" : undefined}>
        {shot({ t, c: cues[index], end: durationInFrames / fps })}
      </g>
      <Subtitles track={subtitles[index]} t={t} />
    </svg>
  );
}
function pressure(opacity: number) {
  return (
    <g opacity={opacity}>
      {text("1,400", 960, 593, 240, gold)}
      {text("psi", 960, 710, 76)}
    </g>
  );
}
function open({ t, c, end }: Shot) {
  const title = ramp(t - c[6], 0.65);
  return (
    <>
      <g
        transform={`translate(960 540) scale(${0.88 + 0.18 * ramp(t, c[6])}) translate(-960 -540)`}
      >
        {pressure(ramp(t, 0.45) * (1 - ramp(t - c[6] + 0.7, 0.6)))}
      </g>
      <g
        opacity={title * ramp(end - t, 0.45)}
        transform={`translate(0 ${24 * (1 - title)})`}
      >
        <path d="M856 354H1064" stroke={red} strokeWidth={10} />
        {text("The Warning Signs", 960, 530, 128)}
        {text("They Missed", 960, 677, 128, gold)}
      </g>
    </>
  );
}
function gulf(t: number) {
  return (
    <>
      {field(sea)}
      <path fill="#287889" d="M0 0H1920V1080H0Z" />
      {range(10).map((i) => (
        <path
          key={i}
          d={`M0 ${i * 120}h1920 M${i * 215} 0v1080`}
          stroke={white}
          opacity={0.1}
        />
      ))}
      <path
        fill={sky}
        stroke={steel}
        strokeWidth={9}
        d="M0 0H1920V815L1820 794 1730 663 1650 500 1590 322 1520 251 1410 287 1300 246 1160 271 1100 266 1080 291 1018 286 1057 322 1016 310 965 340 898 319 854 295 747 286 665 321 576 397 502 479 469 590 490 724 552 858 685 923 825 945 923 888 950 796 1040 766 1144 765 1085 930 1047 1080H0Z"
      />
      <path
        d="M1380 840L1490 784 1610 780 1720 811 1840 899 1920 922V975L1740 925 1610 830 1490 819Z"
        fill={sky}
      />
      {heading("Macondo", true)}
      {text("Gulf of Mexico", 985, 656, 62)}
      <circle
        cx="1070"
        cy="365"
        r={20 + (65 * (t % 1.6)) / 1.6}
        fill="none"
        stroke={gold}
        strokeWidth={4}
        opacity={1 - (t % 1.6) / 1.6}
      />
      <circle cx="1070" cy="365" r="14" fill={gold} />
      <Label x={1240} y={365} end={1070} color={gold}>
        Macondo
      </Label>
    </>
  );
}
function well({ t, c }: Shot) {
  const z = ease(ramp(t - c[1] - 1.6, 1.6));
  if (!z) return gulf(t);
  const active = c.filter((a) => a <= t).length - 1;
  const water = ramp(t - c[13] - 2, 4);
  const barrier =
    active >= 7 && active <= 10
      ? active
      : active >= 14
        ? 9
        : active === 13
          ? 7
          : -1;
  return (
    <>
      <g
        transform={`translate(960 540) scale(${1 + 1.3 * (1 - z)}) translate(-960 ${-245 - 295 * z})`}
      >
        <Section failed={false} />
        <path
          d="M893 680H1027V918H893Z M893 250H940V680H893Z M980 250H1027V680H980Z"
          fill="#967359"
        />
        <rect
          x={893}
          y={250}
          width={134}
          height={455 * water}
          fill="#65ccd4"
          opacity={0.72}
        />
      </g>
      <g opacity={z}>
        {heading("The well", true)}
        {active < 3 ? (
          <>
            <path d="M760 493v82" stroke={white} strokeWidth={3} />
            <Label x={590} y={493} end={760}>
              ≈ 5,000 ft of water
            </Label>
            {active >= 2 && (
              <>
                <path
                  d="M1100 905v105h-60"
                  fill="none"
                  stroke={white}
                  strokeWidth={3}
                />
                <Label x={1300} y={905} end={1100}>
                  ≈ 18,360 ft down
                </Label>
              </>
            )}
          </>
        ) : active < 6 ? (
          <>
            {[
              ["BP", "Operator"],
              ["Transocean", "Rig owner and crew employer"],
              ["Halliburton", "Cement work"],
            ].map(([name, role], i) => (
              <g key={name} opacity={ramp(t - c[3 + i], 0.45)}>
                {text(name, 95, 360 + i * 285, 58, gold, "start")}
                {text(role, 95, 418 + i * 285, 36, white, "start")}
              </g>
            ))}
          </>
        ) : (
          <>
            {[
              [580, 720, 960, "Drilling mud"],
              [1310, 826, 1036, "Steel casing"],
              [570, 954, 934, "Cement"],
              [1320, 494, 1100, "Blowout preventer"],
            ].map(([x, y, end, name], i) => (
              <g
                key={name}
                opacity={barrier === -1 || barrier === 7 + i ? 1 : 0.6}
              >
                <Label
                  x={+x}
                  y={+y}
                  end={+end}
                  color={barrier === 7 + i ? gold : white}
                >
                  {String(name)}
                </Label>
              </g>
            ))}
            {water > 0 && (
              <Label x={580} y={366} end={912} color={gold}>
                Seawater
              </Label>
            )}
          </>
        )}
      </g>
      {z < 1 && (
        <g
          opacity={1 - z}
          transform={`translate(960 540) scale(${1 + z * 6}) translate(-1070 -365)`}
        >
          {gulf(t)}
        </g>
      )}
    </>
  );
}
function cement({ t, c }: Shot) {
  const flow = ramp(t, 7),
    center = t >= c[3],
    log = t >= c[5];
  const y = 505;
  return (
    <>
      {field("#394455")}
      <path d="M0 382Q320 294 770 370T1920 315V1080H0Z" fill="#313949" />
      <path d="M0 812Q300 780 940 859T1920 792V1080H0Z" fill="#755141" />
      {range(260).map((i) => (
        <path
          key={i}
          d={`M${random(i) * 1920} ${random(i + 260) * 1080}l24 -4`}
          stroke="#edcead"
          strokeWidth="4"
          opacity=".13"
        />
      ))}
      {heading("The cement")}
      <path
        d="M748 0H1172V938Q1172 986 1124 986H796Q748 986 748 938Z"
        fill={deep}
      />
      {[-1, 1].map((s) => (
        <g key={s} transform={`translate(960 0) scale(${s} 1)`}>
          <path
            d="M0 931H170V-50"
            fill="none"
            stroke="#baaa95"
            strokeWidth={83}
            pathLength={1}
            strokeDasharray="1"
            strokeDashoffset={1 - ramp(flow * 2132 - 981, 1151)}
          />
          <rect
            x={0}
            width={94}
            height={Math.min(930, Math.max(0, flow * 2132 - 50))}
            fill="#baaa95"
          />
          <rect
            x={0}
            width={94}
            height={710 * ramp(t - 3.5, 2.4)}
            fill={deep}
          />
          <rect x={93} width={36} height={903} fill={steel} />
          <rect x={98} width={9} height={903} fill={white} />
          {[212, 640, 893].map((h) => (
            <rect key={h} x={83} y={h} width={56} height={20} fill={steel} />
          ))}
          {center && (
            <g opacity={ramp(t - c[3], 0.5)}>
              <path
                d="M130 318Q274 437 130 556"
                fill="none"
                stroke={gold}
                strokeWidth={14}
              />
              {[304, 543].map((h) => (
                <rect
                  key={h}
                  x={125}
                  y={h}
                  width={38}
                  height={28}
                  fill={steel}
                />
              ))}
            </g>
          )}
        </g>
      ))}
      {t >= 3.5 && (
        <rect x={867} y={710} width={186} height={202} fill="#baaa95" />
      )}
      {[675, 838].map((h) => (
        <path
          key={h}
          d={`M867 ${h}l93 33 93 -33`}
          stroke={ink}
          strokeWidth={18}
          fill="none"
        />
      ))}
      {t >= c[1] && (
        <Label x={525} y={778} end={933} color={center ? white : gold}>
          Shoe track
        </Label>
      )}
      {t >= c[2] && (
        <Label x={1400} y={855} end={1010}>
          Valves
        </Label>
      )}
      {center && (
        <Label x={1400} y={437} end={1162} color={log ? white : gold}>
          Centralizers
        </Label>
      )}
      {log && (
        <g opacity={ramp(t - c[5], 0.5)}>
          {text("Cement bond log", 96, y - 115, 52, gold, "start")}
          {t < c[7] - 2.3 ? (
            <>
              {text("Checks how well cement", 96, 455, 38, white, "start")}
              {text("has set around the casing", 96, 506, 38, white, "start")}
            </>
          ) : (
            text("Not run", 96, y - 25, 46, white, "start")
          )}
        </g>
      )}
    </>
  );
}
function dial(x: number, name: string, value: number) {
  const angle = -126 + (252 * value) / 1400;
  return (
    <g transform={`translate(${x} 445) scale(.83)`}>
      <circle r={286} fill={steel} />
      <circle r={270} fill={white} />
      {range(43).map((i) => (
        <path
          key={i}
          transform={`rotate(${i * 6 - 126})`}
          d={i % 3 ? "M0 -245v16" : "M0 -245v34"}
          stroke={i >= 38 ? red : ink}
          strokeWidth={i % 3 ? 3 : 7}
        />
      ))}
      <path
        d="M-13 37L0 -207 13 37Z"
        transform={`rotate(${angle})`}
        fill={red}
      />
      <circle r={26} fill={ink} />
      {text(
        Math.round(value).toLocaleString("en-US") + " psi",
        0,
        161,
        56,
        ink,
      )}
      {text(name, 0, 377, 56)}
    </g>
  );
}
function test({ t, c }: Shot) {
  const rise = ease(ramp(t - c[9] - 1.6, c[10] - c[9] - 2.6));
  const stamp = ramp(t - c[15] + 0.65, 0.25),
    split = ease(ramp(t - c[15] - 0.45, 0.45));
  return (
    <>
      {field(ink)}
      {heading("Negative pressure test")}
      {dial(530, "Drill pipe", 1400 * rise)}
      {dial(1390, "Kill line", 0)}
      {t >= c[4] &&
        t < c[8] &&
        text("No flow and no pressure build-up", 960, 857, 42, gold)}
      {t >= c[12] &&
        t < c[13] &&
        text("Proposed explanation · Bladder effect", 960, 870, 38, gold)}
      {t >= c[14] && t < c[15] && text("7:55 pm", 530, 813, 40, gold)}
      {t >= c[10] && t < c[15] && text("No flow", 1390, 813, 40, gold)}
      {stamp > 0 && (
        <g
          transform={`translate(960 445) rotate(-9) scale(${2 - stamp})`}
          opacity={stamp}
        >
          <rect
            x={-260}
            y={-103}
            width={520}
            height={206}
            rx={14}
            stroke={red}
            strokeWidth={14}
            fill={deep}
          />
          {text("GOOD", 0, 52, 148, red)}
          <path
            d="M53 -116L-24 -30 22 6 -54 120"
            stroke="#000"
            strokeWidth={split * 30}
            fill="none"
          />
        </g>
      )}
      {t >= c[16] && text("The well was not sealed", 960, 857, 44, gold)}
    </>
  );
}
function influx({ t, c }: Shot) {
  const chart = t >= c[6] && t < c[10];
  const time = t < c[6] ? "8:52" : chart ? "9:08" : t < c[11] ? "9:30" : "9:38";
  const p = ease(ramp(t - c[7], c[9] - c[7] - 1));
  const front =
    t < c[10]
      ? 1016 - 295 * ramp(t, c[6])
      : 720 - 201 * ramp(t - c[10], c[11] - c[10]) - 259 * ramp(t - c[11], 6);
  return (
    <>
      {chart ? (
        <>
          {field(sky)}
          <rect y={238} width={1920} height={842} fill={ink} />
          {range(5).map((i) => (
            <path
              key={i}
              d={`M245 ${400 + i * 110}H1675`}
              stroke={steel}
              opacity=".28"
              strokeWidth={3}
            />
          ))}
          <path
            d="M245 840L1675 400"
            stroke={gold}
            strokeWidth={10}
            pathLength="1"
            strokeDasharray="1"
            strokeDashoffset={1 - p}
          />
          <circle cx={245 + 1430 * p} cy={840 - 440 * p} r={14} fill={gold} />
          {text("≈ 1,017 psi", 318, 737, 48)}
          {p === 1 && text("1,263 psi", 1550, 352, 48, gold)}
          {t >= c[8] && text("5½ minutes", 960, 965, 46)}
          {text(
            t < c[9] ? "Pumps off" : "Pumping resumed",
            1780,
            155,
            58,
            ink,
            "end",
          )}
        </>
      ) : (
        <>
          <Section />
          {range(180).map((i) => {
            const y = 1016 - ((t * 52 + i * 6.5) % 760);
            if (y < front) return null;
            const x =
              y > 922
                ? interpolate(y, crackY, crackX)
                : 960 + (i % 2 ? 1 : -1) * (39 + 13 * Math.sin(t + i));
            return (
              <circle
                key={i}
                cx={x}
                cy={y}
                r={y > 922 ? 5 : 6 + (1016 - y) / 110}
                fill={gold}
              />
            );
          })}
          <Label x={590} y={959} end={946}>
            Failed cement
          </Label>
          <Label x={1330} y={488} end={1102}>
            Blowout preventer
          </Label>
          <Label x={590} y={341} end={881}>
            Riser
          </Label>
          <Label
            x={1300}
            y={front < 410 ? 345 : Math.max(630, Math.min(875, front + 37))}
            end={1004}
            color={gold}
          >
            Oil and gas
          </Label>
          {t < c[6] && text("BP’s later modelling", 1780, 152, 40, ink, "end")}
          {t >= c[5] &&
            t < c[6] &&
            text("Flow out > flow in", 350, 788, 44, gold)}
        </>
      )}
      {heading(time + " pm", true)}
      {chart && text("Drill pipe pressure", 790, 145, 40, ink)}
    </>
  );
}
function explosion({ t, c }: Shot) {
  const dark = c[5] - 3;
  if (t >= dark)
    return (
      <>
        {t >= c[5] && (
          <g opacity={ramp(t - c[5], 0.45)}>
            {text("Eleven people were killed.", 960, 510, 72)}
            {t >= c[6] && text("Seventeen were injured.", 960, 623, 62, steel)}
          </g>
        )}
      </>
    );
  if (t < c[3])
    return (
      <>
        {field(sky)}
        <rect y="775" width="1920" height="305" fill="#287889" />
        <path d="M0 841Q360 880 970 830T1920 842V1080H0Z" fill={sea} />
        <g transform="translate(-1920 40) scale(3)">
          <Rig />
        </g>
        {heading("9:41 pm", true)}
        {range(150).map((i) => {
          const age = (t * 0.74 + random(i)) % 1;
          return (
            <circle
              key={i}
              cx={960 + age * (random(i + 400) - 0.5) * 790}
              cy={688 - 2090 * age * (1 - age) * (1 + random(i + 7) * 0.2)}
              r={6 + random(i + 200) * 23}
              fill="#755141"
              opacity={ramp(t, 0.55) * (1 - age * 0.65)}
            />
          );
        })}
        {text("Mud-gas separator", 960, 865, 56)}
      </>
    );
  const spread = ease(ramp(t - c[3], dark - c[3] - 0.6));
  return (
    <>
      {field(sea)}
      {heading(t < c[4] ? "Gas spreads" : "9:49 pm")}
      <rect
        x={246}
        y={236}
        width={1428}
        height={680}
        fill={ink}
        stroke={steel}
        strokeWidth={14}
      />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <g
          key={i}
          transform={`translate(${316 + 457 * (i % 3)} ${300 + 310 * Math.floor(i / 3)})`}
        >
          <rect width={374} height={232} fill={steel} />
          <rect x={14} y={14} width={346} height={204} fill="#517588" />
          {range(4).map((j) => (
            <path
              key={j}
              d={`M40 ${55 + j * 41}h294`}
              stroke={ink}
              strokeWidth={10}
            />
          ))}
        </g>
      ))}
      <g opacity={0.78} fill={gold}>
        {range(80).map((i) => (
          <circle
            key={i}
            cx={960 + Math.cos(i) * spread * random(i) * 790}
            cy={576 + Math.sin(i) * spread * random(100 + i) * 385}
            r={spread * 110 + random(i) * 44}
          />
        ))}
      </g>
      <g opacity={ramp(t - dark + 0.17, 0.15)}>{field("#ffe6a0")}</g>
    </>
  );
}
function ram({ t, c }: Shot) {
  const bend = ease(ramp(t - c[2], 2.6)),
    shut = ease(ramp(t - c[3] - 1, 2));
  const dx = 142 * bend;
  return (
    <>
      {field(sea)}
      {heading("Blind shear ram", false, 53)}
      <rect x={650} width={620} height={1080} fill={ink} />
      <rect x={700} width={520} height={1080} fill={deep} />
      {range(3).map((i) => (
        <path
          key={i}
          d={`M960 -50 C960 260 ${960 + dx} 285 ${960 + dx} 539 S960 860 960 1130`}
          stroke={[steel, white, deep][i]}
          strokeWidth={[146, 118, 96][i]}
          fill="none"
        />
      ))}
      {[-1, 1].map((s) => (
        <g key={s} transform={`translate(960 540) scale(${s} 1)`}>
          <rect x={252} y={-218} width={534} height={436} fill={ink} />
          <rect x={286} y={-166} width={524} height={332} fill={red} />
          <rect x={714} y={-182} width={54} height={364} fill="#a64132" />
          <g transform={`translate(${244 - shut * (s === 1 ? 36 : 320)} 0)`}>
            <rect x={100} y={-55} width={420} height={110} fill={steel} />
            <path d="M0 0L95 -110H219V110H95Z" fill={white} />
            <path d="M0 0L95 0V110Z" fill={steel} />
          </g>
        </g>
      ))}
      <Label x={1420} y={196} end={960 + dx * 0.53} color={gold}>
        Drill pipe
      </Label>
      {t >= c[3] && (
        <Label x={1420} y={785} end={1030} color={gold}>
          Off-centre
        </Label>
      )}
      {t >= c[1] && <path d="M528 243V476" stroke={white} strokeWidth={3} />}
      {t >= c[1] && (
        <Label x={325} y={243} end={528}>
          Blade
        </Label>
      )}
      {t >= c[4] && (
        <g>
          <rect y={815} width={1920} height={189} fill={ink} />
          {text(
            t < c[5]
              ? "Chemical Safety Board · Likely that night"
              : t < c[6]
                ? "BP · About 33 hours later"
                : t < c[7]
                  ? "Wiring faults and battery failures"
                  : "Oil flowed into the Gulf for 87 days",
            960,
            875,
            52,
            gold,
          )}
        </g>
      )}
    </>
  );
}
function lessons({ t, c, end }: Shot) {
  if (t >= c[13]) return pressure(ramp(end - t, 1.35) * ramp(t - c[13], 0.4));
  const failures = [c[2] + 0.6, c[3], c[6], c[8]];
  const icons = [
    <path d="M-80 -95V92H80V-95M-44 -95V50H44V-95M-41 12H40" />,
    <path d="M-75 66A100 100 0 1 1 75 66M0 0L51 -55M-51 83H51" />,
    <path d="M-104 -88V84H104M-83 48L-24 -6 18 11 99 -75" />,
    <path d="M-44 -103V103M44 -103V103M-112 -47H-69L-26 0 -69 47H-112ZM112 -47H69L26 0 69 47H112Z" />,
  ];
  return (
    <>
      {field(ink)}
      {heading("Four barriers")}
      {["Cement", "Test", "Monitoring", "Blowout preventer"].map((name, i) => {
        const fail = ease(ramp(t - failures[i], 0.55));
        return (
          <g
            key={name}
            transform={`translate(${300 + i * 440} 475)`}
            opacity={ramp(t - i * 0.45, 0.55)}
          >
            <circle
              r={166}
              stroke={fail ? red : steel}
              strokeWidth={7}
              fill={deep}
            />
            <g
              stroke={white}
              fill="none"
              strokeWidth={13}
              opacity={1 - 0.66 * fail}
            >
              {icons[i]}
            </g>
            <path
              d="M-119 119L119 -119"
              pathLength="1"
              strokeDasharray="1"
              strokeDashoffset={1 - fail}
              stroke={red}
              strokeWidth={18}
            />
            {text(name, 0, 250, 39)}
          </g>
        );
      })}
      {t >= c[3] &&
        text(
          t < c[6]
            ? "Can a bad result stop you?"
            : t < c[8]
              ? "One success can switch off your attention."
              : t < c[10]
                ? "A last line of defence is not a plan."
                : t < c[12]
                  ? "A warning and a comfortable explanation"
                  : "Investigate it, or explain it?",
          960,
          851,
          58,
          gold,
        )}
    </>
  );
}
