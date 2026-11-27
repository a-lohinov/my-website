import type { Metadata } from "next";
import { SiteFooter, SiteHeader } from "../../site-shell";
import {
  CaseDiagram, CaseEditorial, CaseGallery, CaseHero, CaseMedia, CaseNavigation, CaseSection, CaseStats,
} from "../components";
import { assets } from "./assets";
import "../case-study.css";

const phoneSize = "(max-width: 760px) calc(100vw - 48px), 540px";

const description = "An end-to-end UI/UX design case study for ROXFIT, a commercial mobile app for hybrid fitness racing.";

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
    images: [{
      url: assets.homeWorkout.src,
      width: assets.homeWorkout.width,
      height: assets.homeWorkout.height,
      alt: assets.homeWorkout.alt,
    }],
  },
  twitter: { card: "summary_large_image" },
};

const projectDetails = [
  { label: "Role", value: "UI/UX designer" },
  { label: "Scope", value: "End-to-end application design" },
  { label: "Industry", value: "Sports & fitness" },
  { label: "Platforms", value: "iOS and Android" },
  { label: "Type", value: "Commercial product" },
  { label: "Status", value: "Live" },
];

const productStats = [
  { value: "600,000+", label: "Hybrid athletes", source: "Reported by ROXFIT" },
  { value: "4.8/5", label: "U.S. App Store rating", source: "Apple App Store" },
  { value: "4.8K", label: "U.S. App Store ratings", source: "Apple App Store" },
  { value: "100K+", label: "Android downloads", source: "Google Play" },
];

const navigation = [
  { label: "Home", description: "Daily workouts, events and athlete-led sessions." },
  { label: "Train", description: "Workout library, builder and weekly planner." },
  { label: "HYPE", description: "Central entry to the workout assistant." },
  { label: "Races", description: "Event discovery, live tracking and race results." },
  { label: "You", description: "Activity, race history, profile and connected devices." },
];

const lifecycle = [
  { label: "Discover", description: "Browse events and training sessions.", href: "#discovery" },
  { label: "Prepare", description: "Schedule training and plan race splits.", href: "#planner" },
  { label: "Train", description: "Start a session on a phone or watch.", href: "#wearables" },
  { label: "Compete", description: "Follow a pacing plan or track the race live.", href: "#racing" },
  { label: "Analyze", description: "Review workout details and compare race splits.", href: "#workout-results" },
];

export default function RoxfitCaseStudy() {
  return (
    <>
      <SiteHeader caseStudy />
      <main className="site-content case-study">
        <CaseHero
          name="ROXFIT"
          summary="Designing the digital experience for hybrid athletes, from finding a session to reviewing the result."
          metadata={projectDetails}
          image={assets.homeWorkout}
        />

        <CaseSection id="overview" label="Overview">
          <CaseEditorial title="One place to train for a race and see how it went.">
            <p>ROXFIT is a mobile app for hybrid fitness racing. It helps athletes fit running, strength and conditioning into a training week, set a race target and review how they performed.</p>
            <p>The same journey can move from a phone to a watch and back. The app needs to carry the session, the plan and the result across those handoffs.</p>
          </CaseEditorial>
          <CaseMedia media={assets.trainLibrary} />
        </CaseSection>

        <CaseSection id="product-scale" label="Product scale">
          <CaseStats items={productStats} />
          <p className="case-note">Public figures for the released product. Store counts and ratings change over time.</p>
        </CaseSection>

        <CaseSection id="contribution" label="My contribution">
          <CaseEditorial title="I owned the application’s end-to-end UI/UX design.">
            <p>At Konexta Agency, I worked with the agency lead and refined interface options through client feedback. I worked within ROXFIT’s design system across workout discovery, planner interactions, device setup and workout completion.</p>
            <p>My focus in those flows was the handoff. An athlete should be able to recognize the workout, the device or the result when the interface changes around it.</p>
          </CaseEditorial>
        </CaseSection>

        <CaseSection id="challenge" label="The challenge">
          <div className="case-split case-challenge">
            <div className="case-copy">
              <p className="case-statement">Make the next number clear.</p>
              <p>Before a race, an athlete can compare a finish target, station splits and run pace. During the race, a glance at the watch has to answer a smaller question. Am I on pace?</p>
              <p>The challenge is to keep enough detail for planning and analysis while giving first-time and experienced athletes a clear next action under time pressure.</p>
            </div>
            <CaseMedia media={assets.raceGoalsCover} sizes={phoneSize} />
          </div>
        </CaseSection>

        <CaseSection id="architecture" label="Product architecture">
          <CaseEditorial title="Five entry points, one training loop.">
            <p>Training starts in Home or Train. Races carries the athlete from finding an event to seeing the result. The You area connects personal history with device settings.</p>
          </CaseEditorial>
          <div className="case-architecture">
            <CaseDiagram title="Main navigation" items={navigation} />
            <CaseDiagram title="Athlete journey" items={lifecycle} sequence />
          </div>
          <div className="case-nav-evidence">
            <CaseMedia media={assets.tabBar} sizes={phoneSize} />
            <p className="case-note">The diagram follows ROXFIT’s official navigation guide. The reference image uses Events and Profile in the last two slots.</p>
          </div>
        </CaseSection>

        <CaseSection id="decisions" label="Design decisions">
          <div className="case-decisions">
            <article className="case-split case-discovery" id="discovery">
              <div className="case-copy case-decision-copy">
                <h3>Find a session that fits.</h3>
                <p>Some athletes start with a goal. Others have 30 minutes and need an idea. I grouped discovery around time and focus and explored recommendation cards for athlete-led and popular sessions.</p>
                <p>The Train view gives the week the most space and puts the library one tap away. That keeps browsing available when today’s plan is already the priority.</p>
              </div>
              <CaseMedia media={assets.workoutEntry} className="case-single-screen" sizes={phoneSize} />
            </article>

            <article className="case-decision-wide" id="planner">
              <div className="case-editorial case-decision-copy">
                <h3>Give a workout a place in the week.</h3>
                <div className="case-copy">
                  <p>A reschedule has two pieces of information to preserve: the session being moved and the day it will land on. I explored states that distinguish the original slot, valid destinations and the updated plan.</p>
                  <p>In the released interface, the schedule action sits beside the start action. The planner gives the chosen day a distinct marker and shows the workout under that date.</p>
                </div>
              </div>
              <CaseMedia
                media={assets.workoutPlanner}
                className="case-annotated"
                sizes={phoneSize}
                annotations={[
                  { title: "Schedule from the workout.", text: "The secondary action stays beside Get started.", x: 5.5, y: 85 },
                  { title: "Read the plan by day.", text: "The highlighted day and scheduled status make the destination visible.", x: 91.5, y: 26 },
                ]}
              />
            </article>

            <article className="case-split case-pairing" id="wearables">
              <CaseMedia media={assets.watchPairing} sizes={phoneSize} />
              <div className="case-copy case-decision-copy">
                <h3>Give every device state a next step.</h3>
                <p>A new connection and a saved watch call for different actions. I explored an empty device list that leads into setup and saved-device states with the relevant connection action in context.</p>
                <p>Keeping device management in settings leaves the workout screen free to show the session and the action to start it.</p>
              </div>
            </article>

            <article className="case-split case-finishing" id="workout-results">
              <div className="case-copy case-decision-copy">
                <h3>Keep the result shaped like the workout.</h3>
                <p>In completion flows I explored, strength work retained sets, reps and weight, while conditioning retained rounds and time. Grouping those figures around the original workout makes them easier to interpret.</p>
                <p>The watch’s completion screen uses a related hierarchy. The elapsed time comes first. Keeping or discarding the workout is a separate decision.</p>
              </div>
              <CaseMedia media={assets.watchResults} sizes={phoneSize} />
            </article>

            <article className="case-decision-wide" id="racing">
              <div className="case-editorial case-decision-copy">
                <h3>Trace a race back to its splits.</h3>
                <div className="case-copy">
                  <p>Race preparation starts from a finish goal and breaks it into station targets. After the race, a split table helps locate where time changed and ranking graphs show how position shifted through the event.</p>
                  <p className="case-note">Released product reference from ROXFIT’s race guides.</p>
                </div>
              </div>
              <div className="case-race-pair">
                <CaseMedia media={assets.raceSplits} sizes={phoneSize} />
                <CaseMedia media={assets.raceCompare} sizes={phoneSize} />
              </div>
            </article>
          </div>
        </CaseSection>

        <CaseSection id="visual-language" label="Visual language">
          <CaseEditorial title="Let color and type signal what to read first.">
            <p>In the illustrated release, yellow marks primary actions, selected states and the pacing data worth scanning. Neutral surfaces separate groups of information without competing with those signals.</p>
            <p>Large totals provide a starting point. Smaller units and row labels keep times, distances and rankings interpretable when the screen gets dense.</p>
          </CaseEditorial>
          <CaseMedia media={assets.raceTarget} />
        </CaseSection>

        <CaseSection id="design-system" label="Design system">
          <CaseEditorial title="Repeat the patterns athletes already know.">
            <p>Grouping, selected states and action placement carry across the released screens. The examples below are details from ROXFIT’s guides, which show how the existing product system is used.</p>
          </CaseEditorial>
          <CaseGallery label="Observed interface patterns" items={[
            { title: "Block selection", description: "A selected row precedes a single continue action.", media: assets.workoutBlock },
            { title: "Structured inputs", description: "Volume, target, weight and rest each get their own control.", media: assets.workoutVolume },
            { title: "Sync feedback", description: "A dedicated state tells the athlete when a workout is still waiting.", media: assets.watchQueue },
          ]} />
        </CaseSection>

        <CaseSection id="design-craft" label="Design craft">
          <CaseEditorial title="Design for a glance, then a closer look.">
            <p>The watch keeps elapsed time prominent and groups controls below it. During pacing, the signed time difference and its position support the color cue. This matters when someone can only look for a moment.</p>
            <p>Readable units, contrast and a stable action order matter on screens used under time pressure.</p>
          </CaseEditorial>
          <div className="case-craft-pair">
            <CaseMedia media={assets.watchRunning} sizes={phoneSize} />
            <CaseMedia media={assets.watchDelta} sizes={phoneSize} />
          </div>
        </CaseSection>

        <CaseSection id="outcome" label="Outcome">
          <CaseEditorial title="A commercial app with a connected training journey.">
            <p>ROXFIT is available on iOS and Android. The delivered experience connects choosing and planning a session, training with a wearable and reading the result.</p>
            <p>My design work covered the interfaces and decisions that let athletes move between those steps.</p>
          </CaseEditorial>
        </CaseSection>

        <CaseSection id="showcase" label="Final showcase">
          <CaseMedia media={assets.watchWorkout} />
          <CaseNavigation next={{ href: "/work/valorx", name: "Valorx" }} />
        </CaseSection>
      </main>
      <SiteFooter />
    </>
  );
}
