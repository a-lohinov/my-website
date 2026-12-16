"use client";

import { MarkerTitle } from "./marker-title";

import { type PointerEvent, useRef } from "react";
import { useReducedMotion } from "./use-reduced-motion";
import styles from "./hero.module.css";

const layers = [
  {
    name: "receipt", width: 1200, height: 1111, view: "390 100 422 876",
    outline: "M444 103 L578 124 633 167 739 193 760 210 807 220 796 246 786 250 728 400 739 439 730 448 758 501 751 562 751 617 738 728 763 768 762 791 794 894 771 909 432 971 436 705 400 600 395 501 401 475 431 408 428 361 403 283 403 261Z",
  },
  {
    name: "spikes", width: 1200, height: 1196, view: "14 14 1176 1170",
    outline: "M20 420L239 387Q272 329 330 282L333 149 456 209 482 198 565 18 687 191 779 213 829 179 830 238 900 293 1122 262 1024 459Q1056 549 1049 666L1185 818 989 856 912 946 916 1140 783 1030 724 1050 655 1180 570 1061 481 1046 371 1096 363 991 313 949 128 968 206 795Q166 703 172 583Z",
  },
  {
    name: "disc", width: 973, height: 986, view: "4 6 968 980",
    outline: "M8 497a480 486 0 1 0 960 0a480 486 0 1 0 -960 0 M425 498a62 61 0 1 0 124 0a62 61 0 1 0 -124 0",
  },
  {
    name: "sign", width: 736, height: 736, view: "36 41 662 658",
    outline: "M40 221L250 45 499 49 516 59 689 248 695 266 692 507 680 530 491 696 212 689 109 592 102 575 46 534 39 520 42 333 50 323 48 278 41 267Z",
  },
  {
    name: "card", width: 736, height: 736, view: "141 105 454 518",
    outline: "M145 196L149 180 458 109 469 120 537 319 537 333 572 435 Q630 530 523 556L323 614Q259 632 246 560L243 521 232 509 234 493 223 482 225 462 213 448 215 428 204 415Z",
  },
  {
    name: "cube", width: 736, height: 736, view: "169 151 399 435",
    outline: "M174 276Q169 247 195 235L354 158Q369 151 385 159L548 239Q566 247 564 270L547 445Q546 461 532 469L384 576Q367 587 351 575L203 465Q190 457 189 442Z",
  },
];

export function Hero() {
  const scene = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  function move(event: PointerEvent<HTMLDivElement>) {
    if (reduced || !scene.current) return;
    const rect = event.currentTarget.getBoundingClientRect();
    scene.current.style.setProperty("--x", String(2 * (event.clientX - rect.left) / rect.width - 1));
    scene.current.style.setProperty("--y", String(2 * (event.clientY - rect.top) / rect.height - 1));
  }

  function reset() {
    scene.current?.style.removeProperty("--x");
    scene.current?.style.removeProperty("--y");
  }

  return (
    <div className="hero" onPointerMove={move} onPointerDown={move}
      onPointerLeave={reset} onPointerCancel={reset} onPointerUp={e => e.pointerType === "touch" && reset()}>
      <div ref={scene} className={styles.scene} aria-hidden="true">
        {layers.map(({ name, width, height, view, outline }) => (
          <svg key={name} className={styles[name]} viewBox={view}>
            <defs>
              <clipPath id={name}><path d={outline} clipRule="evenodd" /></clipPath>
            </defs>
            <image href={`/images/hero/${name}.png`} width={width} height={height} clipPath={`url(#${name})`} />
          </svg>
        ))}
      </div>
      <p>Oleksandr Lohinov</p>
      <MarkerTitle />
    </div>
  );
}
