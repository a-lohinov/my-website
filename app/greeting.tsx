"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "./use-reduced-motion";

const greetings = [
  { language: "en", text: "Hello" },
  { language: "lt", text: "Labas" },
  { language: "es", text: "Hola" },
  { language: "sw", text: "Jambo" },
  { language: "uk", text: "Привіт" },
  { language: "ko", text: "안녕" },
  { language: "haw", text: "Aloha" },
  { language: "pt", text: "Olá" },
];

export function Greeting() {
  const reducedMotion = useReducedMotion();
  const [index, setIndex] = useState(0);
  const greeting = greetings[reducedMotion ? 0 : index];

  useEffect(() => {
    if (reducedMotion) return;

    const timer = window.setInterval(() => {
      if (!document.hidden) setIndex((current) => (current + 1) % greetings.length);
    }, 2200);

    return () => window.clearInterval(timer);
  }, [reducedMotion]);

  return (
    <h1 id="intro-title">
      <span className="visually-hidden">{greetings[0].text}</span>
      <span aria-hidden="true" className="greeting-word" key={greeting.language} lang={greeting.language}>
        {greeting.text}
      </span>
    </h1>
  );
}
