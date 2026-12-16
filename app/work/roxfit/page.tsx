import type { Metadata } from "next";
import { PortfolioCaseStudy, type CaseStudy } from "../components";
import { RoxfitConstraintArt, RoxfitGoalArt, RoxfitModelArt, RoxfitUsersArt, roxfitTheme } from "./context-art";
import { assets } from "./assets";

const description = "Product design case study for ROXFIT: workout planning, Apple Watch setup and result sync for hybrid fitness athletes.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.lohinov.com"),
  title: "ROXFIT product design case study | Oleksandr Lohinov",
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
  description: "I designed how a training session moves between iPhone and Apple Watch.",
  path: "/work/roxfit",
  services: ["Mobile app design", "Watch interface design", "Interaction design"],
  overview: "I designed the experience of planning a workout on an iPhone, starting it on an Apple Watch and syncing the results back to the phone. The key was making each handoff clear, especially when an athlete has only a moment to glance at their wrist.",
  metadata: [
    { label: "Role", value: "Product designer" },
    { label: "Scope", value: "Planning, watch setup, completion" },
    { label: "Platform", value: "iOS and Apple Watch" },
    { label: "Status", value: "Live commercial product" },
  ],
  hero: assets.homeWorkout,
  narrative: {
    executive: {
      problem: "Athletes plan on the phone and train on the watch. Each handoff can lose the session, the device or the result.",
      role: "Product designer at Konexta. UI/UX for discovery, planning, watch setup and completion.",
      result: "Released on iOS with Apple Watch and documented in ROXFIT’s guides.",
    },
    context: {
      title: "A training app for hybrid fitness racing.",
      description: "Athletes plan their week, train with a watch and review the result.",
      theme: roxfitTheme,
      facts: [
        { label: "Model", value: "Consumer app, iOS and Android", art: <RoxfitModelArt /> },
        { label: "Users", value: "Hybrid fitness athletes", art: <RoxfitUsersArt /> },
        { label: "Goal", value: "One session, phone to wrist to result", art: <RoxfitGoalArt /> },
        { label: "Constraint", value: "Existing design system, glanceable watch", art: <RoxfitConstraintArt /> },
      ],
    },
    problem: {
      title: "Keep the session intact across devices.",
      description: "The phone has room to plan. The watch gets a glance. The result has to stay safe when the phone is out of reach.",
      media: assets.trainLibrary,
    },
    exploration: {
      title: "Three handoffs, three choices.",
      tradeoffs: [
        {
          id: "scheduling",
          question: "Where should a workout get its day?",
          options: [
            { title: "Planner-first scheduling", status: "Rejected", description: "Athletes would leave the workout they chose to find it again in a calendar." },
            { title: "Drag to reschedule", status: "Explored", description: "Distinct states for the original slot, valid destinations and the updated plan." },
            { title: "Schedule beside Get started", status: "Chosen", description: "Both actions in the workout detail, so the workout and its day stay in one view." },
          ],
        },
        {
          id: "device-setup",
          question: "Where should the watch be set up?",
          options: [
            { title: "Prompt on the workout screen", status: "Rejected", description: "Interrupts the moment an athlete wants to start." },
            { title: "Contextual device states", status: "Explored", description: "An empty list leads into setup; a saved watch shows its action in place." },
            { title: "Settings, then send from preview", status: "Chosen", description: "Setup is rare and training is daily, so the workout screen stays focused on starting." },
          ],
        },
        {
          id: "result-shape",
          question: "What should the watch show at the end?",
          options: [
            { title: "One generic summary", status: "Rejected", description: "Strength and conditioning are read in different units." },
            { title: "Result shaped like the workout", status: "Explored", description: "Strength keeps sets, reps and weight; conditioning keeps rounds and time." },
            { title: "Time first, confirmed discard", status: "Chosen", description: "The watch confirms the save. The phone keeps room for the full breakdown." },
          ],
        },
      ],
    },
    system: {
      title: "What happens around the main path.",
      cases: [
        { title: "Unsynced workout", description: "The queue shows pending, done or retry." },
        { title: "Accidental discard", description: "Confirmation before deleting." },
        { title: "No device yet", description: "An empty list leads to setup." },
        { title: "Reading at a glance", description: "Time first, stable control order." },
      ],
      media: [assets.watchRunning, assets.watchQueue],
    },
    validation: {
      title: "Released. Not yet measured flow by flow.",
      description: "I have no feature-level data from the engagement.",
      signals: [
        { title: "Sessions scheduled from preview" },
        { title: "Watch setup completion" },
        { title: "Sync retries and discards" },
      ],
    },
    reflection: {
      title: "What I would do differently.",
      items: [
        { title: "Test on the wrist mid-workout", description: "Fatigue changes what a glance can read." },
        { title: "Design sync states first", description: "They shape the whole completion flow." },
      ],
    },
  },
  decisions: [
    {
      id: "workflow",
      title: "Put scheduling beside the workout.",
      description: "Start now or schedule the same session. Once scheduled, it appears on its day in the planner.",
      media: [assets.workoutEntry, assets.workoutPlanner],
    },
    {
      id: "wearables",
      title: "Set up once, send from the workout.",
      description: "The watch is connected once in settings. Each session is sent from its preview.",
      media: [assets.watchPairing],
    },
    {
      id: "workout-results",
      title: "Show where the result is after the workout.",
      description: "Time comes first. Discarding needs confirmation. Unsynced workouts stay on the watch.",
      media: [assets.watchResults],
    },
  ],
  website: { href: "https://www.roxfit.app/guides/sync-apple-watch/", label: "ROXFIT Apple Watch guide" },
  next: { href: "/work/mobileriz", name: "Mobileriz" },
};

export default function RoxfitCaseStudy() {
  return <PortfolioCaseStudy study={study} />;
}
