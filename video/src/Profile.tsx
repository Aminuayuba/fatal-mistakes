import { gold, white } from "./Composition";

const navy = "#081f31";

export const Profile = ({ roundPreview = false }) => (
  <svg width="800" height="800" viewBox="0 0 800 800">
    {roundPreview ? (
      <circle cx="400" cy="400" r="400" fill={navy} />
    ) : (
      <rect width="800" height="800" fill={navy} />
    )}
    <path
      d="M400 76 692 584H108Z"
      fill="none"
      stroke={gold}
      strokeWidth={64}
      strokeLinejoin="round"
    />
    <g fill={white}>
      <path d="M239 470H561L545 501H255Z M278 470V425H316V401H337V470Z M465 470V435H517V470Z" />
      <path
        d="M346 472L386 255H414L454 472M371 333H429L359 402H441L371 333M366 252H434M339 446H461"
        stroke={white}
        strokeWidth={18}
        fill="none"
        strokeLinejoin="bevel"
      />
      <path
        d="M456 436L492 362L478 436M492 362V404"
        stroke={white}
        strokeWidth={11}
        fill="none"
        strokeLinejoin="round"
      />
      <path d="M276 497H302V532H276ZM328 497H354V532H328ZM446 497H472V532H446ZM498 497H524V532H498Z" />
    </g>
    <path
      d="M590 342L448 460L475 465L362 518L396 536L274 616H295L422 535L389 518L515 460L478 452L597 354Z"
      fill="#fa443b"
    />
  </svg>
);
