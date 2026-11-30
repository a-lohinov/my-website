"use client";

import { useEffect, useState, type CSSProperties } from "react";
import catalog from "./greetings.json";
import { useReducedMotion } from "./use-reduced-motion";

type GreetingEntry = readonly [language: string, text: string];

const defaultGreeting: GreetingEntry = ["es", catalog.spa];
const greetings: readonly GreetingEntry[] = Object.entries(catalog);
const compactScript = /[\p{Script=Latin}\p{Script=Cyrillic}\p{Script=Greek}]/u;

function shuffleGreetings() {
  const order = [...greetings];

  for (let index = order.length - 1; index > 0; index--) {
    const other = Math.floor(Math.random() * (index + 1));
    [order[index], order[other]] = [order[other], order[index]];
  }

  return order;
}

function estimatedWidth(text: string) {
  let width = 0;
  for (const character of text) {
    if (/\p{Mark}|\p{Format}/u.test(character)) continue;
    width += compactScript.test(character) || /\s/u.test(character) ? 0.65 : 1.05;
  }
  return Math.max(1, width);
}

export function Greeting() {
  const reducedMotion = useReducedMotion();
  const [greeting, setGreeting] = useState<GreetingEntry>(defaultGreeting);
  const [language, text] = reducedMotion ? defaultGreeting : greeting;

  useEffect(() => {
    if (reducedMotion) return;

    let order = shuffleGreetings();
    let previous = defaultGreeting[1];

    function advance() {
      if (document.hidden) return;
      if (!order.length) order = shuffleGreetings();

      // Identical greetings can belong to different languages.
      const nextIndex = order.findIndex(([, text]) => text !== previous);
      const [next] = order.splice(Math.max(0, nextIndex), 1);
      previous = next[1];
      setGreeting(next);
    }

    advance();
    const timer = window.setInterval(advance, 2400);
    return () => window.clearInterval(timer);
  }, [reducedMotion]);

  return (
    <h1 className="greeting" id="intro-title">
      <span className="visually-hidden">Hello</span>
      <bdi
        key={language}
        className="greeting-word"
        lang={language}
        aria-hidden="true"
        style={{ "--greeting-width": estimatedWidth(text) } as CSSProperties}
      >
        {text}
      </bdi>
    </h1>
  );
}
