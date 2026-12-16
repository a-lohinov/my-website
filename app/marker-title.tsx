import styles from "./hero.module.css";

const product = [
  "M32 98 L43 19 M37 26 C93 -6 92 50 39 61",
  "M82 95 L95 22 M90 27 C143 -5 147 47 91 57 L125 95",
  "M167 19 C135 17 119 105 156 94 C189 84 198 7 162 21",
  "M196 93 L207 19 M202 19 C263 9 250 83 194 95",
  "M261 18 C245 74 245 104 271 88 Q291 76 300 18",
  "M355 36 C359 -9 307 32 307 74 Q309 110 350 76",
  "M366 23 L420 15 M393 21 L379 94",
];
const designer = [
  "M10 194 L23 119 M17 120 C76 106 64 183 9 195",
  "M112 115 L76 121 L63 194 L102 186 M72 156 L105 149",
  "M164 125 C156 98 99 138 129 151 C202 172 97 211 115 178",
  "M188 114 L173 192",
  "M249 132 C258 89 204 128 200 171 C197 212 238 182 246 155 L221 161",
  "M256 191 L271 117 L296 189 L312 111",
  "M365 112 L329 119 L315 190 L353 185 M325 154 L355 148",
  "M369 187 L384 115 M379 121 C434 86 441 143 378 151 L422 196",
];

export function MarkerTitle() {
  return (
    <h1 className={styles.marker}>
      <span className="visually-hidden">Product Designer</span>
      <svg viewBox="-4 0 448 238" aria-hidden="true" fill="none" stroke="currentColor" strokeLinejoin="round">
        <defs>
          <filter id="dry-ink" x="-10%" y="-10%" width="120%" height="120%">
            <feTurbulence baseFrequency=".26 .48" numOctaves="3" seed="12" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="4" xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </defs>
        <g transform="rotate(-4 220 110)" filter="url(#dry-ink)">
          {[...product, ...designer].map((d, index) => (
            <g key={d} style={{ animationDelay: `${index * 132 + 160}ms` }}>
              <path d={d} pathLength="1" strokeWidth="12" strokeLinecap="round" />
              {[-5, -2, 1, 4].map(offset => (
                <path key={offset} d={d} pathLength="1" strokeWidth=".8" stroke="#111"
                  transform={`translate(${offset} ${offset / 2})`} opacity=".32" />
              ))}
              <path d={d} pathLength="1" strokeWidth="1" transform="translate(-8 1)" opacity=".68" />
              <path d={d} pathLength="1" strokeWidth="2" transform="translate(6 -3)" opacity=".84" />
            </g>
          ))}
        </g>
        <g transform="rotate(-4 220 110)" fill="currentColor">
          {[[30, 96, 13, 340], [277, 87, 12, 810], [62, 191, 26, 1320],
            [128, 191, 10, 1550], [294, 188, 19, 1920], [417, 193, 13, 2200]].map(([x, y, length, delay]) => (
            <g key={x} transform={`translate(${x} ${y}) skewX(-4)`} style={{ animationDelay: `${delay}ms` }}>
              <path pathLength="1" strokeWidth="0" style={{ transformOrigin: "0 0" }} className={styles.drip}
                d={`M-4 0 Q-1 3 -1 ${length - 4} C-6 ${length + 5} 5 ${length + 5} 1 ${length - 4} Q1 3 4 0Z`} />
            </g>
          ))}
        </g>
      </svg>
    </h1>
  );
}
