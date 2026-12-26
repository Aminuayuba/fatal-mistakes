import {
  Composition,
  Sequence,
  random,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

export const MyComposition = () => (
  <Composition
    id="OffshoreWell"
    component={Well}
    durationInFrames={900}
    fps={30}
    width={1920}
    height={1080}
  />
);

export const ink = "#102d40",
  white = "#f6faf6",
  gold = "#ffca50",
  steel = "#9ebac2";
export const Rig = () => (
  <g fill={ink}>
    <path d="M716 220H1204L1180 260H740Z" />
    <path d="M730 242H1190L1184 253H736Z" fill="#ed6744" />
    <path d="M757 220V185H825V158H862V220M1054 220V180H1140V220" />
    <path d="M750 184H831M1046 179H1148" stroke="#ed6744" strokeWidth="9" />
    {[770, 790, 810, 1067, 1087, 1107, 1127].map((x) => (
      <rect key={x} x={x} y="196" width="11" height="9" fill="#b1e1e2" />
    ))}
    <g stroke={ink} fill="none" strokeWidth="7">
      <path d="M899 220L943 42H977L1021 220M960 42V220M932 87H988L921 131H999L910 175H1010L899 220M932 87L999 131L910 175L1021 220" />
      <path d="M1104 176L1229 91L1128 176M1229 91V142" strokeWidth="5" />
    </g>
    <path d="M934 39H986M885 181H1035" stroke="#ed6744" strokeWidth="11" />
  </g>
);

// Shared coordinates keep the bubbles inside the failed cement.
export const crackY = [922, 945, 969, 991, 1016];
export const crackX = [960, 976, 948, 968, 960];
export const Section = ({ failed = true }) => (
  <g>
    <rect width="1920" height="1080" fill="#e4f3ef" />
    <rect y="248" width="1920" height="400" fill="#287889" />
    <path d="M0 327Q450 359 960 320T1920 338V620H0Z" fill="#206779" />
    <path d="M0 448Q480 407 960 448T1920 423V630H0Z" fill="#19556a" />
    {Array.from({ length: 42 }, (_, i) => (
      <path
        key={i}
        d={`M${random(i) * 1920} ${255 + random(i + 45) * 38}h${12 + random(i + 97) * 91}`}
        stroke="#86ced1"
        strokeWidth="3"
        opacity=".55"
      />
    ))}
    <path
      d="M0 575Q230 551 508 580T960 575Q1270 564 1510 578T1920 566V1080H0Z"
      fill="#394455"
      stroke="#af9980"
      strokeWidth="12"
    />
    <path d="M0 726Q360 660 790 737T1510 729L1920 685V1080H0Z" fill="#313949" />
    <path d="M0 863Q330 788 920 878T1920 814V1080H0Z" fill="#252f40" />
    <path d="M0 1045Q430 981 960 1004T1920 960V1080H0Z" fill="#755141" />
    {Array.from({ length: 180 }, (_, i) => (
      <path
        key={i}
        d={`M${random(i) * 1920} ${605 + random(i + 200) * 478}l15 -2`}
        stroke="#edcead"
        strokeWidth="3"
        opacity=".14"
      />
    ))}
    <rect x="875" y="244" width="170" height="772" fill="#091e30" />
    {[875, 1027].map((x) => (
      <g key={x}>
        <rect x={x} y="250" width="18" height="758" fill={steel} />
        <rect x={x + 5} y="250" width="5" height="758" fill={white} />
        {[312, 395, 608, 782, 962].map((y) => (
          <rect key={y} x={x - 5} y={y} width="28" height="15" fill={steel} />
        ))}
      </g>
    ))}
    {[1, -1].map((s) => (
      <g key={s} transform={`translate(960 0) scale(${s} 1)`}>
        <rect x="68" y="440" width="58" height="132" fill={ink} />
        {[462, 508].map((y) => (
          <g key={y}>
            <rect x="68" y={y} width="95" height="36" rx="5" fill="#ed6744" />
            <rect x="126" y={y + 5} width="44" height="26" fill="#a64132" />
          </g>
        ))}
        {[434, 550, 570].map((y) => (
          <rect key={y} x="67" y={y} width="76" height="13" fill={steel} />
        ))}
      </g>
    ))}
    <rect x="940" y="218" width="40" height="462" fill="#d4e3e4" />
    <rect x="951" y="218" width="18" height="462" fill="#517588" />
    {[292, 492, 658].map((y) => (
      <rect key={y} x="936" y={y} width="48" height="22" rx="3" fill={steel} />
    ))}
    <rect x="893" y="922" width="134" height="86" fill="#baaa95" />
    <path d="M875 1008H1045L1031 1016H889Z" fill="#897865" />
    <path d="M893 922H1027M875 1008H1045" stroke={steel} strokeWidth="7" />
    {Array.from({ length: 48 }, (_, i) => (
      <circle
        key={i}
        cx={900 + random(i) * 120}
        cy={930 + random(i + 61) * 69}
        r={2 + random(i + 90) * 2}
        fill="#897865"
      />
    ))}
    {failed && (
      <polyline
        points={crackY.map((y, i) => [crackX[i], y].join(",")).join(" ")}
        fill="none"
        stroke="#091e30"
        strokeWidth="16"
        strokeLinejoin="round"
      />
    )}
    <Rig />
  </g>
);

const Gas = () => {
  const t = useCurrentFrame() / useVideoConfig().fps;
  return (
    <g fill={gold}>
      <g
        opacity={interpolate(t, [4, 5], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })}
      >
        <Label x={580} y={843} end={911} color={gold}>
          Rising gas
        </Label>
      </g>
      {Array.from({ length: 150 }, (_, i) => {
        const age = t - 1.5 - i * 0.21;
        const y = 1016 - age * (28 + random(i) * 2);
        if (y < 260 || age <= 0) return null;
        const spread = Math.min(1, Math.max(0, (922 - y) / 65));
        const x =
          interpolate(y, crackY, crackX, { extrapolateLeft: "clamp" }) +
          spread * (i % 2 ? 1 : -1) * (46 + 7 * Math.sin(age * 2 + i));
        return (
          <circle
            key={i}
            cx={x}
            cy={y}
            r={5 + spread * (2 + random(i + 230) * 4 + (922 - y) / 320)}
            opacity={Math.min(1, (y - 260) / 12, age * 4)}
          />
        );
      })}
    </g>
  );
};

export const Label = ({
  x,
  y,
  end,
  children,
  color = white,
}: {
  x: number;
  y: number;
  end: number;
  children: string;
  color?: string;
}) => {
  const side = end > x ? 1 : -1;
  return (
    <g fill={color}>
      <text
        x={x}
        y={y + 11}
        textAnchor={side === 1 ? "end" : "start"}
        fontSize="36"
        fontWeight="600"
      >
        {children}
      </text>
      <path
        d={`M${x + side * 24} ${y}H${end}`}
        stroke={color}
        strokeWidth="2.5"
      />
      <circle cx={end} cy={y} r="6" stroke={ink} strokeWidth="2" />
    </g>
  );
};

export const Well = () => (
  <svg width="1920" height="1080" fontFamily="Arial, sans-serif">
    <Section />
    <Sequence layout="none" name="Rising gas">
      <Gas />
    </Sequence>
    <g fill={ink} fontWeight="700">
      <text x="96" y="80" fontSize="22" letterSpacing="4">
        DEEPWATER HORIZON / MACONDO
      </text>
      <text x="92" y="158" fontSize="71" letterSpacing="-2">
        Gas influx
      </text>
    </g>
    <Label x={1360} y={207} end={1139} color={ink}>
      Rig
    </Label>
    <Label x={580} y={360} end={884}>
      Marine riser
    </Label>
    <Label x={1360} y={480} end={1090}>
      Blowout preventer
    </Label>
    <Label x={580} y={589} end={701}>
      Seabed · 5,067 ft
    </Label>
    <Label x={1290} y={780} end={1036}>
      Production casing
    </Label>
    <Label x={580} y={680} end={960}>
      Drill pipe end · 8,367 ft
    </Label>
    <Label x={1290} y={943} end={1007}>
      Cement shoe track
    </Label>
    <Label x={580} y={970} end={948}>
      Failed cement
    </Label>
    <Label x={1290} y={1016} end={960}>
      Well bottom · 18,360 ft
    </Label>
    <text x="96" y="1034" fill={white} fontSize="22" letterSpacing="2">
      SIMPLIFIED SECTION / NOT TO SCALE
    </text>
  </svg>
);
