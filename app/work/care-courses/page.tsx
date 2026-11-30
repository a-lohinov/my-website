import type { Metadata } from "next";
import { PortfolioCaseStudy, type CaseStudy } from "../components";
import { assets, coverScreens } from "./assets";

const description = "A product design case study on mobile caregiver lessons and team training oversight in CareCourses.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.lohinov.com"),
  title: "CareCourses product design case study | Alex Lohinov",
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
  productName: "CareCourses by Workforce",
  summary: "Training that fits a caregiver’s shift.",
  description: "CareCourses is a training platform for care teams. Caregivers can take lessons and exams on their phones, while administrators assign training and track completion across the team.",
  metadata: [
    { label: "Audience", value: "Caregivers and agency administrators" },
    { label: "Platform", value: "Responsive web" },
    { label: "Scope shown", value: "Lessons, course progress and team oversight" },
  ],
  hero: assets.studyDesk,
  heroScreens: coverScreens,
  challenge: {
    title: "Make it easy to pick up where you left off.",
    description: "A caregiver may have time for one lesson between responsibilities. A manager needs to see who is on track and whose deadline is approaching. Both need a clear training status, at the scale of an individual lesson or an entire team.",
  },
  decisions: [
    {
      id: "mobile-lessons",
      title: "Keep lesson controls in a familiar place.",
      description: "The mobile lesson layouts give the media room to breathe. The controls for playback, marking a lesson done and navigating stay along the bottom as the lesson format changes.",
      media: [assets.lessonVideo, assets.lessonImage],
      caption: "Two mobile lesson layouts exported from the Workforce design file.",
    },
    {
      id: "training-progress",
      title: "Give each role the progress it needs.",
      description: "The course view surfaces the current module, completed work and scores across attempts. The team dashboard puts each caregiver’s initial and annual training side by side, with progress bars and due dates for quick follow-up.",
      media: [assets.courseProgress, assets.teamDashboard],
      caption: "A course progress frame from Figma alongside the published team dashboard.",
    },
  ],
  outcome: {
    label: "Product in use",
    title: "From lesson completion to team oversight.",
    description: "The released platform supports mobile lessons, exams and team reporting. The screens shown here pair individual frames from the Workforce design file with a view of the published product.",
  },
  website: { href: "https://www.care-courses.com/", label: "CareCourses official website" },
  next: { href: "/work/valorx", name: "Valorx" },
};

export default function CareCoursesCaseStudy() {
  return <PortfolioCaseStudy study={study} />;
}
