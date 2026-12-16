import type { Metadata } from "next";
import { PortfolioCaseStudy, type CaseStudy } from "../components";
import { CareCoursesConstraintArt, CareCoursesGoalArt, CareCoursesModelArt, CareCoursesUsersArt, careCoursesTheme } from "./context-art";
import { assets, coverScreens } from "./assets";

const description = "A product design case study on mobile caregiver lessons and team training oversight in CareCourses.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.lohinov.com"),
  title: "CareCourses product design case study | Oleksandr Lohinov",
  description,
  alternates: { canonical: "/work/care-courses" },
  openGraph: {
    type: "article",
    title: "CareCourses product design case study",
    description,
    url: "/work/care-courses",
    images: [{ ...assets.teamDashboard, url: assets.teamDashboard.src }],
  },
  twitter: { card: "summary_large_image" },
};

const study: CaseStudy = {
  name: "CARECOURSES",
  productName: "CareCourses",
  summary: "Training that fits a caregiver’s shift.",
  description: "Mobile lessons for caregivers and progress tracking for administrators.",
  path: "/work/care-courses",
  services: ["Responsive web design", "Mobile UX", "Dashboard design"],
  overview: "I designed CareCourses for caregivers who study between shifts and managers who track team progress. Caregivers can resume a lesson on their phone, while managers can see which courses are due and who needs support.",
  metadata: [
    { label: "Role", value: "Product designer" },
    { label: "Scope", value: "Lessons, progress, team dashboard" },
    { label: "Platform", value: "Responsive web" },
    { label: "Status", value: "Live product" },
  ],
  hero: assets.studyDesk,
  heroScreens: coverScreens,
  narrative: {
    executive: {
      problem: "Caregivers fit required training between shifts. Administrators need to spot who is behind before a deadline.",
      role: "Product designer at Konexta. Designed mobile lessons, course progress and the team dashboard.",
      result: "Released with mobile lessons, exams and team reporting.",
    },
    context: {
      title: "Required training for care teams.",
      description: "Agencies assign training. Caregivers complete it on their phones.",
      theme: careCoursesTheme,
      facts: [
        { label: "Model", value: "B2B for care agencies", art: <CareCoursesModelArt /> },
        { label: "Users", value: "Caregivers, administrators", art: <CareCoursesUsersArt /> },
        { label: "Goal", value: "On-time training, early warnings", art: <CareCoursesGoalArt /> },
        { label: "Constraint", value: "Short sessions, small screens", art: <CareCoursesConstraintArt /> },
      ],
    },
    problem: {
      title: "Make it easy to pick up where you left off.",
      description: "A caregiver may have time for one lesson. A manager needs to see who is falling behind.",
    },
    exploration: {
      title: "Two roles, two moments.",
      tradeoffs: [
        {
          id: "lesson-controls",
          question: "Where should lesson controls live?",
          options: [
            { title: "Controls per lesson format", status: "Rejected", description: "Each format would teach a new layout, which costs time in a short session." },
            { title: "Overlay on the media", status: "Rejected", description: "Saves space, but covers content and is harder to reach one-handed." },
            { title: "Fixed bottom bar", status: "Chosen", description: "Same controls in the same place for every format. Less room for media, nothing to relearn." },
          ],
        },
        {
          id: "caregiver-progress",
          question: "How should a caregiver see progress?",
          options: [
            { title: "A single percentage", status: "Rejected", description: "Easy to read, but doesn’t say what to do next." },
            { title: "Current module first", status: "Chosen", description: "The next module leads, followed by completed work and exam scores." },
          ],
        },
        {
          id: "team-view",
          question: "How should administrators review the team?",
          options: [
            { title: "A list per course", status: "Rejected", description: "Answers how a course is doing, not who needs a reminder." },
            { title: "A row per caregiver", status: "Chosen", description: "Initial and annual training side by side with due dates, because admins follow up with people." },
          ],
        },
      ],
    },
    system: {
      title: "States around a lesson and a deadline.",
      cases: [
        { title: "Interrupted lesson", description: "Resumes at the same module." },
        { title: "Failed exam", description: "Previous scores stay visible." },
        { title: "Approaching due date", description: "Shown next to progress." },
        { title: "Two training tracks", description: "Initial and annual tracked apart." },
      ],
    },
    validation: {
      title: "Released. Signals worth tracking.",
      description: "I have no usage data from the engagement.",
      signals: [
        { title: "On-time completion" },
        { title: "Resumed lessons" },
        { title: "Follow-up before due dates" },
      ],
    },
    reflection: {
      title: "What I would do differently.",
      items: [
        { title: "Test during a real shift break", description: "Short, noisy moments change what works." },
        { title: "Make accessibility the default", description: "Larger type and captions for every caregiver." },
      ],
    },
  },
  decisions: [
    {
      id: "mobile-lessons",
      title: "Keep lesson controls in a familiar place.",
      description: "Playback, Mark as done and navigation stay at the bottom in every lesson format.",
      media: [assets.lessonVideo, assets.lessonImage],
    },
    {
      id: "training-progress",
      title: "Give each role the progress it needs.",
      description: "Caregivers see the next module first. Administrators see initial and annual training with due dates.",
      media: [assets.courseProgress, assets.teamDashboard],
    },
  ],
  website: { href: "https://www.care-courses.com/", label: "CareCourses official website" },
  next: { href: "/work/valorx", name: "Valorx" },
};

export default function CareCoursesCaseStudy() {
  return <PortfolioCaseStudy study={study} />;
}
