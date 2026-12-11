// Self-contained artistic Pastel Divine Elegance SVG data URIs for FlowingMenu thumbnails

function svgToDataUri(svg: string): string {
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

export const menuArtworks = {
  dateLotus: svgToDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 120">
      <defs>
        <linearGradient id="bg1" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#FFF0BF"/>
          <stop offset="50%" stop-color="#F8DDE3"/>
          <stop offset="100%" stop-color="#FFF8ED"/>
        </linearGradient>
      </defs>
      <rect width="240" height="120" fill="url(#bg1)"/>
      <circle cx="52" cy="35" r="38" fill="#F9DCC4" opacity="0.45"/>
      <circle cx="190" cy="85" r="44" fill="#DCECF7" opacity="0.42"/>
      <g transform="translate(120,64)" fill="#5C1F2B" opacity="0.88">
        <path d="M0,-36 C12,-18 14,0 0,14 C-14,0 -12,-18 0,-36Z"/>
        <path d="M-28,-22 C-8,-14 -2,0 -6,14 C-22,8 -30,-6 -28,-22Z" opacity="0.8"/>
        <path d="M28,-22 C8,-14 2,0 6,14 C22,8 30,-6 28,-22Z" opacity="0.8"/>
        <ellipse cx="0" cy="18" rx="30" ry="5" fill="#C69B50" opacity="0.85"/>
      </g>
    </svg>
  `),

  timeDiya: svgToDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 120">
      <defs>
        <linearGradient id="bg2" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#F9DCC4"/>
          <stop offset="50%" stop-color="#FFF0BF"/>
          <stop offset="100%" stop-color="#FFF8ED"/>
        </linearGradient>
      </defs>
      <rect width="240" height="120" fill="url(#bg2)"/>
      <circle cx="120" cy="48" r="38" fill="#FFF0BF" opacity="0.65"/>
      <path d="M120,20 C130,36 132,50 120,58 C108,50 110,36 120,20Z" fill="#C69B50"/>
      <path d="M120,28 C126,38 126,48 120,54 C114,48 114,38 120,28Z" fill="#FFF0BF"/>
      <path d="M78,64 Q120,96 162,64 Q142,84 120,84 Q98,84 78,64Z" fill="#5C1F2B"/>
    </svg>
  `),

  villaHome: svgToDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 120">
      <defs>
        <linearGradient id="bg3" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#DDEFE2"/>
          <stop offset="50%" stop-color="#FFF8ED"/>
          <stop offset="100%" stop-color="#F9DCC4"/>
        </linearGradient>
      </defs>
      <rect width="240" height="120" fill="url(#bg3)"/>
      <circle cx="60" cy="30" r="36" fill="#DCECF7" opacity="0.45"/>
      <circle cx="185" cy="80" r="42" fill="#F8DDE3" opacity="0.45"/>
      <path d="M68,62 L120,26 L172,62 Z" fill="#5C1F2B" opacity="0.9"/>
      <rect x="82" y="62" width="76" height="40" rx="4" fill="#FFF8ED" stroke="#C69B50" stroke-width="3"/>
      <path d="M110,102 L110,76 A10,10 0 0 1 130,76 L130,102 Z" fill="#8C3143"/>
    </svg>
  `),

  gardenBlossom: svgToDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 120">
      <defs>
        <linearGradient id="bg4" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#DDEFE2"/>
          <stop offset="50%" stop-color="#FFF8ED"/>
          <stop offset="100%" stop-color="#F8DDE3"/>
        </linearGradient>
      </defs>
      <rect width="240" height="120" fill="url(#bg4)"/>
      <circle cx="85" cy="58" r="24" fill="#F8DDE3" opacity="0.8"/>
      <circle cx="120" cy="48" r="26" fill="#F9DCC4" opacity="0.8"/>
      <circle cx="155" cy="62" r="24" fill="#DCECF7" opacity="0.8"/>
      <circle cx="120" cy="58" r="10" fill="#C69B50"/>
    </svg>
  `),

  mapCompass: svgToDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 120">
      <defs>
        <linearGradient id="bg5" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#DCECF7"/>
          <stop offset="50%" stop-color="#DDEFE2"/>
          <stop offset="100%" stop-color="#FFF0BF"/>
        </linearGradient>
      </defs>
      <rect width="240" height="120" fill="url(#bg5)"/>
      <path d="M20,90 Q90,45 145,72 T225,35" fill="none" stroke="#C69B50" stroke-width="4" stroke-dasharray="7 6"/>
      <path d="M120,24 C104,24 92,36 92,52 C92,72 120,98 120,98 C120,98 148,72 148,52 C148,36 136,24 120,24 Z" fill="#5C1F2B"/>
      <circle cx="120" cy="50" r="10" fill="#FFF8ED"/>
    </svg>
  `),
};
