// npx remotion still scripts/thumb2.tsx Thumb2 out/thumb2.png
import { registerRoot, Still } from "remotion";
import { gold, ink, white, steel } from "../src/Composition";

const Bridge = ({ y }: { y: number }) => (
  <g transform={`translate(951 ${y})`}>
    {[-1, 1].map((k) => (
      <g key={k} transform={`scale(${k} 1) translate(44 0) rotate(-19)`}>
        <path d="M0 -85H390V0H0Z" fill="#54899a" fillOpacity=".8" />
        <path
          d="M0 -85H390M0 -44H390M10 -85V0M88 -85V0M166 -85V0M244 -85V0M322 -85V0"
          stroke={white}
          strokeWidth={9}
        />
        <path d="M-8 0H390V65H-12L8 41L-12 26L9 16Z" fill={ink} />
        <path d="M-8 0H390V48H-1L8 41L-12 26L9 16Z" fill={gold} />
        <path d="M-8 0H390" stroke={white} strokeWidth={7} />
      </g>
    ))}
    <path
      d="M-16 -145L-4 -73L28 -87L-12 12L-6 -46L-38 -28Z M-95 -184L-31 -102L-62 -177Z M106 -169L36 -106L74 -184Z"
      fill="#ff633d"
    />
    <path
      d="M-42 72L-12 83L-37 110ZM20 60L37 82L8 95ZM51 98L74 106L56 127Z"
      fill={gold}
    />
  </g>
);
const Thumbnail = () => (
  <svg width={1280} height={720}>
    <rect width={1280} height={720} fill="#071e30" />
    {Array.from({ length: 6 }, (_, i) => (
      <g key={i} transform={`translate(${614 + 119 * i} 0)`}>
        {Array.from({ length: 5 }, (_, j) => (
          <rect
            key={j}
            y={j * 156 - 36}
            width={108}
            height={143}
            fill={(i + j) % 4 === 0 ? "#36515b" : "#153e51"}
          />
        ))}
      </g>
    ))}
    <path
      d="M693 0V506M1209 0V506M951 0V116M951 351V422"
      stroke={steel}
      strokeWidth={12}
    />
    <svg
      x={614}
      width={666}
      height={720}
      viewBox="614 0 666 720"
      overflow="hidden"
    >
      <Bridge y={277} />
      <Bridge y={571} />
    </svg>
    <g fontFamily="DejaVu Sans" fontWeight="bold" letterSpacing={-5}>
      {["ONE", "SMALL", "CHANGE"].map((word, i) => (
        <text
          key={word}
          x={38}
          y={[261, 422, 583][i]}
          fontSize={[207, 157, 151][i]}
          textLength={[423, 516, 546][i]}
          lengthAdjust="spacingAndGlyphs"
          fill={i === 2 ? gold : white}
        >
          {word}
        </text>
      ))}
    </g>
  </svg>
);
registerRoot(() => (
  <Still id="Thumb2" component={Thumbnail} width={1280} height={720} />
));
