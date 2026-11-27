import type { CaseImage } from "../components";

export const assets = {
  homeWorkout: {
    src: "/images/roxfit/home-workout.webp",
    width: 1400,
    height: 933,
    alt: "ROXFIT on a phone beside a workout preview on a gym bench",
  },
  trainLibrary: {
    src: "/images/roxfit/train-library.webp",
    width: 1280,
    height: 720,
    alt: "Three ROXFIT screens showing the training planner, workout details and workout discovery",
  },
  raceGoalsCover: {
    src: "/images/roxfit/race-goals-cover.webp",
    width: 1280,
    height: 720,
    alt: "Race Calculator targets on a phone beside a watch showing the live pacing delta",
  },
  tabBar: {
    src: "/images/roxfit/tab-bar.webp",
    width: 774,
    height: 252,
    alt: "ROXFIT bottom navigation with Home, Train, the centre action, Events and Profile",
  },
  workoutEntry: {
    src: "/images/roxfit/workout-entry.webp",
    width: 316,
    height: 630,
    alt: "ROXFIT Train tab with a weekly calendar and the workout library entry",
  },
  workoutPlanner: {
    src: "/images/roxfit/workout-planner.webp",
    width: 716,
    height: 630,
    alt: "Workout detail with a scheduling action beside the weekly Train planner",
  },
  watchPairing: {
    src: "/images/roxfit/watch-pairing.webp",
    width: 787,
    height: 630,
    alt: "The route from ROXFIT profile settings to Apps and Devices",
  },
  watchResults: {
    src: "/images/roxfit/watch-results.webp",
    width: 860,
    height: 630,
    alt: "Workout Complete and Discard Workout confirmation on Apple Watch",
  },
  raceSplits: {
    src: "/images/roxfit/race-splits.webp",
    width: 1280,
    height: 720,
    alt: "ROXFIT race result with a station split table and ranking graphs",
  },
  raceCompare: {
    src: "/images/roxfit/race-compare.webp",
    width: 1280,
    height: 720,
    alt: "Split comparison showing the time and difference at each station",
  },
  raceTarget: {
    src: "/images/roxfit/race-calculator.webp",
    width: 1248,
    height: 720,
    alt: "Two ROXFIT Race Calculator screens showing the finish goal and station targets",
  },
  workoutBlock: {
    src: "/images/roxfit/workout-block.webp",
    width: 716,
    height: 630,
    alt: "Workout builder block type selection and its resulting exercise list",
  },
  workoutVolume: {
    src: "/images/roxfit/workout-volume.webp",
    width: 716,
    height: 630,
    alt: "Workout builder with separate volume, target, weight and rest controls",
  },
  watchRunning: {
    src: "/images/roxfit/watch-running.webp",
    width: 392,
    height: 630,
    alt: "Apple Watch workout player with elapsed time and Pause, Lap and End actions",
  },
  watchQueue: {
    src: "/images/roxfit/watch-queue.webp",
    width: 392,
    height: 630,
    alt: "Apple Watch notification that the workout has not synced",
  },
  watchDelta: {
    src: "/images/roxfit/watch-delta.webp",
    width: 860,
    height: 630,
    alt: "Apple Watch pacing readouts for ahead and behind the target",
  },
  watchWorkout: {
    src: "/images/roxfit/watch-workout.webp",
    width: 1280,
    height: 720,
    alt: "ROXFIT workout preview and compatible wearable screens on a gym floor",
  },
} satisfies Record<string, CaseImage>;
