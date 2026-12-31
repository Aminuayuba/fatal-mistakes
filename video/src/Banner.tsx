import { random } from "remotion";
import { gold, white, ink } from "./Composition";

const night = "#081f31";
const teal = "#367e8c";

// The horizon and reflections continue beyond the centre crop.
function Sea() {
  return (
    <g>
      <path d="M0 824H2560V1440H0Z" fill="#09263a" />
      <path d="M0 942Q460 890 1020 958T2560 923V1440H0Z" fill="#082236" />
      <path d="M0 1120Q580 1040 1250 1130T2560 1100V1440H0Z" fill={night} />
      <path d="M0 824H2560" stroke="#266173" strokeWidth="4" />
      {Array.from({ length: 105 }, (_, i) => {
        const depth = random(i + 400);
        return (
          <path
            key={i}
            d={`M${random(i) * 2700 - 140} ${837 + depth * 485}h${22 + random(i + 200) * 186}`}
            stroke={teal}
            strokeWidth={2 + random(i + 100) * 4}
            opacity={0.55 * (1 - depth)}
          />
        );
      })}
    </g>
  );
}

function Platform() {
  return (
    <g transform="translate(755 824)">
      <path d="M-95.61 0A155 155 0 1 1 95.61 0Z" fill={gold} />
      <path
        d="M-178 -110H178M-178 -88H178M-178 -61H178M-178 -28H178"
        stroke={night}
        strokeWidth="5"
      />
      <g stroke={night} fill="none" strokeLinejoin="bevel" strokeWidth={9}>
        <path d="M-58 -79L-14 -240H14L58 -79M0 -240V-79M-26 -200H26L-38 -157H38L-50 -114H50M-26 -200L38 -157L-50 -114" />
        <path
          d="M72 -104L137 -177L92 -100M137 -177V-135M132 -135H142"
          strokeWidth="6"
        />
        <path d="M-111 -91V-166M-128 -151H-94M-22 -243H22" />
      </g>
      <path
        d="M-133 -75V-118H-92V-139H-68V-75M64 -75V-117H120V-75"
        fill={night}
      />
      <path
        d="M-166 -83H166L146 -53H-146Z"
        fill={night}
        stroke={gold}
        strokeWidth={4}
      />
      <path d="M-145 -66H145" stroke={teal} strokeWidth={6} />
      {[-119, -99, -79, 70, 89, 108].map((x) => (
        <rect key={x} x={x} y={-105} width="10" height="9" fill={white} />
      ))}
      <path
        d="M-116 -54V0M-80 -54V0M80 -54V0M116 -54V0"
        stroke={night}
        strokeWidth={16}
      />
      <path
        d="M-120 0L-80 -54M-80 0L-120 -54M120 0L80 -54M80 0L120 -54"
        stroke={night}
        strokeWidth={7}
      />
      <path
        d="M-200 0H198M-163 17H-72M80 17H146M-124 35H99M-66 66H30"
        stroke="#5cb3b9"
        strokeWidth={6}
      />
      <path d="M-51 17H58M-34 50H72" stroke={gold} strokeWidth={6} />
    </g>
  );
}
export const Banner = () => (
  <svg width="2560" height="1440" fontFamily="DejaVu Sans, sans-serif">
    <rect width="2560" height="1440" fill={night} />
    <path
      d="M0 712H340L442 744H0ZM2560 629H2260L2140 656H2560Z"
      fill={ink}
      opacity={0.55}
    />
    <Sea />
    <Platform />
    <g
      fontWeight="900"
      fontSize={154}
      letterSpacing="3"
      strokeWidth={4}
      strokeLinejoin="round"
    >
      <text
        x={991}
        y={713}
        fill={white}
        stroke={white}
        textLength={362}
        lengthAdjust="spacingAndGlyphs"
      >
        FATAL
      </text>
      <text
        x={1382}
        y={713}
        fill={gold}
        stroke={gold}
        textLength={602}
        lengthAdjust="spacingAndGlyphs"
      >
        MISTAKES
      </text>
    </g>
    <g transform="translate(997 750) skewX(-20)" fill={gold}>
      {[10, 34, 58].map((x) => (
        <rect key={x} x={x} width={14} height={35} />
      ))}
    </g>
    <text
      x={1090}
      y={785}
      fontSize={47}
      textLength={888}
      lengthAdjust="spacingAndGlyphs"
      fill="#daefef"
    >
      The warnings before the disaster
    </text>
  </svg>
);
