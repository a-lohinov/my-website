import type { Metadata } from "next";
import { PortfolioCaseStudy, type CaseStudy } from "../components";
import { assets } from "./assets";

const description = "Designing the handoff from a workout plan on the phone to an Apple Watch session and a saved result in Roxfit.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.lohinov.com"),
  title: "ROXFIT product design case study | Alex Lohinov",
  description,
  alternates: { canonical: "/work/roxfit" },
  openGraph: {
    type: "article",
    title: "ROXFIT product design case study",
    description,
    url: "/work/roxfit",
    images: [{ ...assets.homeWorkout, url: assets.homeWorkout.src }],
  },
  twitter: { card: "summary_large_image" },
};

const study: CaseStudy = {
  name: "ROXFIT",
  productName: "Roxfit",
  summary: "Plan on the phone. Train from the wrist.",
  description: "I worked on workout discovery, planning, wearable setup and completion for a hybrid fitness app. This case follows a session from the weekly planner to Apple Watch and back.",
  metadata: [
    { label: "Role", value: "UI/UX designer" },
    { label: "Scope", value: "Planning, device setup, completion" },
    { label: "Shown in this case", value: "iOS and Apple Watch" },
    { label: "Product status", value: "Released" },
  ],
  hero: assets.homeWorkout,
  challenge: {
    title: "Keep the session intact across devices.",
    description: "The phone is where athletes have room to inspect a workout and fit it into their week. During training, the watch has to put the timer and controls within a glance. A completed session also needs a clear status when the phone is out of reach.",
  },
  decisions: [
    {
      id: "workflow",
      title: "Put scheduling beside the workout.",
      description: "The Train tab brings the weekly calendar and workout library together. In the workout detail, athletes can start immediately or schedule the same session. Once scheduled, the workout appears on its day in the planner.",
      media: [assets.workoutEntry, assets.workoutPlanner],
      caption: "The Train tab, workout details and the session in the weekly planner.",
    },
    {
      id: "wearables",
      title: "Give each device state a next step.",
      description: "I explored a setup action for the first device and contextual actions for watches already on the list. In the released app, athletes manage connections in settings and send a session to the watch from its workout preview.",
      media: [assets.watchPairing],
      caption: "The published Apple Watch setup path through Apps and Devices.",
    },
    {
      id: "workout-results",
      title: "Show where the result is after the workout.",
      description: "The watch gives athletes a summary as soon as they finish. Discarding requires confirmation. If a completed workout is waiting to transfer, it stays on the watch and the sync queue shows whether delivery is pending, complete or needs a retry.",
      media: [assets.watchResults, assets.watchQueue],
      caption: "Completion, discard confirmation and the unsynced state on Apple Watch.",
    },
  ],
  outcome: {
    title: "The phone and watch each have a clear job.",
    description: "Athletes set up and schedule sessions on the phone, follow them on the watch and return to the phone for the full breakdown. The published guides document these interactions in the released app.",
  },
  website: { href: "https://www.roxfit.app/guides/sync-apple-watch/", label: "ROXFIT Apple Watch guide" },
  next: { href: "/work/mobileriz", name: "Mobileriz" },
};

export default function RoxfitCaseStudy() {
  return <PortfolioCaseStudy study={study} />;
}
