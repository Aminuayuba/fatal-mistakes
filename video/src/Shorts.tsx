import {
  Composition,
  Html5Audio,
  staticFile,
  random,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import type { Caption } from "@remotion/captions";
import { Rig, white, ink, steel, gold } from "./Composition";
import tracks from "./shorts.json";

const night = "#081f31",
  sea = "#19556a",
  red = "#ed6744",
  sky = "#e4f3ef";
const ramp = (v: number) => Math.min(1, Math.max(0, v));
const ease = (v: number) => ramp(v) ** 2 * (3 - 2 * ramp(v));
const repeat = (n: number) => Array.from({ length: n }, (_, i) => i);
const bg = (fill: string) => <rect width={1080} height={1920} fill={fill} />;
const title = (s: string, y: number, size: number, color = white, x = 480) => (
  <text
    x={x}
    y={y}
    textAnchor="middle"
    fill={color}
    fontSize={size}
    fontWeight={800}
  >
    {s}
  </text>
);
type Shot = { t: number; c: number[]; page: number };

export const Shorts = () => (
  <>
    {tracks.map((track, index) => (
      <Composition
        key={index}
        id={`Short${index + 1}`}
        component={Short}
        defaultProps={{ index }}
        width={1080}
        height={1920}
        fps={30}
        durationInFrames={Math.ceil(
          (track[track.length - 1].endMs * 30) / 1000,
        )}
      />
    ))}
  </>
);

function Short({ index }: { index: number }) {
  const t = useCurrentFrame() / useVideoConfig().fps;
  const track: Caption[] = tracks[index];
  const c = track.map((a) => a.startMs / 1000);
  const page = c.filter((start) => start <= t).length - 1;
  const lines = track[page].text.split("\n");
  const draw = [pressure, blades, clock][index];
  return (
    <>
      <Html5Audio src={staticFile(`short${index + 1}.mp3`)} />
      <svg width={1080} height={1920} fontFamily="DejaVu Sans, sans-serif">
        {bg(night)}
        {draw({ t, c, page })}
        <g transform="translate(80 174)">
          <path
            d="M0 0l13 -32h16L16 0ZM28 0l13 -32h16L44 0ZM56 0l13 -32h16L72 0Z"
            fill={gold}
          />
          <text
            x={108}
            fill={white}
            fontWeight={700}
            fontSize={33}
            letterSpacing={6}
          >
            FATAL MISTAKES
          </text>
        </g>
        <rect y={1280} width={1080} height={640} fill={night} />
        <path d="M84 1320H188" stroke={gold} strokeWidth={9} />
        {lines.map((line, i) => (
          <text
            key={i}
            x={80}
            y={1425 + i * 87}
            fill={white}
            fontWeight={700}
            fontSize={69}
            textLength={line.length >= 18 ? 805 : undefined}
            lengthAdjust="spacingAndGlyphs"
          >
            {line}
          </text>
        ))}
      </svg>
    </>
  );
}

function pressure({ t, c, page }: Shot) {
  if (page === 11)
    return (
      <>
        {bg("#030c13")}
        {title("11", 838, 360, white)}
      </>
    );
  if (page >= 9)
    return (
      <>
        {title("Less than", 330, 66)}
        {title("2 hours later", 442, 98, gold)}
        {ocean(t, 816)}
        {blast(t - c[10], 735, 506)}
      </>
    );
  const accepted = ease((t - c[8]) / 0.25);
  return (
    <>
      {title("DRILL PIPE", 305, 46, steel)}
      <g transform="translate(480 675)">
        <circle r="319" fill={steel} />
        <circle r="298" fill={white} />
        {repeat(41).map((i) => (
          <path
            key={i}
            d={i % 4 ? "M0 -272v19" : "M0 -272v37"}
            transform={`rotate(${-118 + i * 5.9})`}
            stroke={i >= 34 ? red : ink}
            strokeWidth={i % 4 ? 4 : 9}
          />
        ))}
        <path
          d="M-15 42L0 -244 15 42Z"
          fill={red}
          transform={`rotate(${105 - 34 * (1 - ease(t / 0.65)) + 1.6 * Math.sin(t * 9)})`}
        />
        <circle r={30} fill={ink} />
        {title("1,400", 168, 107, ink, 0)}
        {title("psi", 232, 54, sea, 0)}
      </g>
      {page >= 4 && page < 7 && (
        <g opacity={ramp((t - c[4]) * 4)}>
          {title("OTHER LINE", 1092, 40, steel)}
          {title("No flow", 1195, 92, gold)}
        </g>
      )}
      {page === 7 && title("Bladder effect", 1149, 79, gold)}
      {accepted > 0 && (
        <g
          opacity={accepted}
          transform={`translate(480 1125) rotate(-6) scale(${1.22 - 0.22 * accepted})`}
        >
          <rect
            x={-304}
            y={-74}
            width={608}
            height={148}
            fill={night}
            stroke={red}
            strokeWidth={12}
          />
          {title("ACCEPTED", 30, 86, red, 0)}
        </g>
      )}
    </>
  );
}

function ocean(t: number, level: number) {
  return (
    <g>
      <rect y={level - 310} width={1080} height={310} fill={sky} />
      <rect y={level} width={1080} height={940} fill={sea} />
      <path d={`M0 ${level + 80}q240 -36 540 0t540 0v600H0Z`} fill="#15465e" />
      {repeat(40).map((i) => (
        <path
          key={i}
          d={`M${random(i) * 1080 + 8 * Math.sin(i + t)} ${level + 12 + random(i + 40) * 120}h${28 + random(i + 80) * 90}`}
          stroke="#73bdc8"
          strokeWidth={4}
          opacity={0.58}
        />
      ))}
      <g transform={`translate(480 ${level}) scale(1.22) translate(-960 -249)`}>
        <Rig />
      </g>
    </g>
  );
}
function blast(age: number, y: number, top: number) {
  if (age < 0) return null;
  return (
    <svg y={top} width={1080} height={1280 - top} overflow="hidden">
      <g transform={`translate(480 ${y - top})`}>
        {repeat(32).map((i) => {
          const a = i * 2.4;
          const p = ease(age / (0.45 + random(i) * 0.65));
          return (
            <circle
              key={i}
              cx={Math.cos(a) * p * (320 - i * 9)}
              cy={Math.sin(a) * p * (190 - i * 5) - 85 * age}
              r={p * (60 + random(i + 55) * 100)}
              fill={i < 15 ? red : i < 26 ? gold : "#fff0bf"}
            />
          );
        })}
      </g>
      <rect
        width={1080}
        height={1280}
        fill="#fff2cc"
        opacity={ramp(1 - age * 6)}
      />
    </svg>
  );
}

function blades({ t, c, page }: Shot) {
  const bend = ease((t - c[4] + 0.4) / 1.25);
  const shift = 113 * bend;
  const close = ease((t - c[4]) / 0.95);
  const cut = ease((t - c[11]) / 0.45);
  const tip = page >= 6 ? "Off centre" : "Steel blades";
  const label =
    page >= 11
      ? "Likely punctured"
      : page >= 9
        ? "Buckled pipe"
        : page >= 5
          ? "No seal"
          : "Last line of defence";
  return (
    <>
      {title(label, 338, page < 5 ? 73 : 84, gold)}
      <g transform="translate(480 803)">
        <rect x={-550} y={-388} width={1200} height={835} fill={sea} />
        <rect x={-239} y={-388} width={478} height={835} fill={ink} />
        <rect x={-209} y={-388} width={418} height={835} fill={night} />
        <path
          d="M0 -388V447"
          stroke={steel}
          strokeWidth={4}
          strokeDasharray="15 15"
          opacity={bend * 0.7}
        />
        {[steel, white, "#17384d"].map((color, i) => (
          <path
            key={color}
            d={`M0 -388 C0 -220 ${shift} -185 ${shift} 0 S0 236 0 447`}
            stroke={color}
            fill="none"
            strokeWidth={[152, 125, 93][i]}
          />
        ))}
        {[-1, 1].map((side) => (
          <g key={side} transform={`scale(${side} 1)`}>
            <rect x={226} y={-174} width={400} height={348} fill={ink} />
            <rect x={248} y={-135} width={377} height={270} fill={red} />
            <rect x={350} y={-154} width={44} height={308} fill="#a64132" />
            <g
              transform={`translate(${199 - close * (side === 1 ? 13 : 236) - cut * (side === 1 ? 41 : 8)} 0)`}
            >
              <rect x={93} y={-48} width={386} height={96} fill={steel} />
              <path d="M0 0L89 -97H177V97H89Z" fill={white} />
              <path d="M0 0H89V97Z" fill="#7eabb7" />
            </g>
          </g>
        ))}
        {cut > 0 && (
          <path
            d="M143 -77L117 -21L147 7L102 80"
            stroke={gold}
            strokeWidth={cut * 14}
            fill="none"
          />
        )}
      </g>
      <rect
        x={100}
        y={page < 6 ? 541 : 1054}
        width={340}
        height={86}
        rx={6}
        fill={night}
      />
      {title(tip, page < 6 ? 600 : 1114, 44, white, 270)}
      {page < 6 ? (
        <path d="M270 627V696" stroke={gold} strokeWidth={5} />
      ) : (
        <path d="M440 1097L547 998" stroke={gold} strokeWidth={5} />
      )}
    </>
  );
}

function clock({ t, c, page }: Shot) {
  const time =
    page < 3
      ? "8:52"
      : page < 6
        ? "9:08"
        : page < 8
          ? "9:30"
          : page < 11
            ? "9:38"
            : "9:49";
  const pressure = page >= 3 && page < 6;
  const rise = ease((t - c[3]) / (c[6] - c[3]));
  const gas = page >= 8 ? ease((t - c[8] + 0.4) / (c[11] - c[8])) : 0;
  return (
    <>
      {title(time, 359, 175, gold, 420)}
      {title("PM", 350, 55, steel, 748)}
      {ocean(t, 725)}
      <rect y={1060} width={1080} height={230} fill="#394455" />
      <path
        d="M0 1071Q270 1046 565 1068T1080 1064"
        stroke="#af9980"
        fill="none"
        strokeWidth={13}
      />
      <rect x={399} y={725} width={162} height={550} fill={night} />
      {[399, 545].map((x) => (
        <rect key={x} x={x} y={725} width={16} height={550} fill={steel} />
      ))}
      <path d="M480 725V1130" stroke={white} strokeWidth={28} />
      {[-1, 1].map((s) => (
        <g key={s} transform={`translate(480 960) scale(${s} 1)`}>
          <rect x={62} width={70} height={107} fill={ink} />
          <path d="M65 27H174M65 79H174" stroke={red} strokeWidth={33} />
        </g>
      ))}
      {repeat(68).map((i) => {
        const y = 1272 - ((i * 12 + t * 80) % 542);
        if (y < 1265 - 197 * ramp((t + 0.5) / c[3]) - 330 * gas) return null;
        return (
          <circle
            key={i}
            cx={480 + (i % 2 ? 1 : -1) * (39 + 9 * Math.sin(i + t))}
            cy={y}
            r={6 + gas * 5}
            fill={gold}
          />
        );
      })}
      {pressure ? (
        <g>
          <rect x={52} y={767} width={842} height={466} rx={16} fill={night} />
          {title("Pumps off", 866, 61, white)}
          {repeat(4).map((i) => (
            <path
              key={i}
              d={`M120 ${940 + i * 72}H821`}
              stroke={sea}
              strokeWidth={4}
            />
          ))}
          <path
            d="M120 1156L821 940"
            pathLength="1"
            strokeDasharray="1"
            strokeDashoffset={1 - rise}
            stroke={gold}
            strokeWidth={12}
          />
          <circle
            cx={120 + 701 * rise}
            cy={1156 - 216 * rise}
            r={18}
            fill={gold}
          />
        </g>
      ) : page < 3 ? (
        <>
          {title("Flow", 1187, 56, white, 222)}
          <path d="M308 1168H412" stroke={gold} strokeWidth={5} />
        </>
      ) : page >= 8 && page < 11 ? (
        <>
          {title("Riser", 887, 56, white, 214)}
          <path d="M317 866H404" stroke={gold} strokeWidth={5} />
        </>
      ) : null}
      {blast(t - c[12] - 0.13, 643, 415)}
    </>
  );
}
