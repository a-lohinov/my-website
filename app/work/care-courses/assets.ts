import type { PortfolioImage } from "../../portfolio-image";

export const assets = {
  studyDesk: {
    src: "/images/care-courses/study-desk.webp",
    width: 1600,
    height: 900,
    alt: "",
  },
  teamDashboard: {
    src: "/images/care-courses/team-dashboard.webp",
    width: 1223,
    height: 806,
    alt: "CareCourses team dashboard showing progress and due dates for initial and annual training",
  },
  lessonVideo: {
    src: "/images/care-courses/lesson-video.webp",
    width: 780,
    height: 1624,
    alt: "CareCourses mobile lesson with a caregiver video, playback and progress controls",
  },
  lessonImage: {
    src: "/images/care-courses/lesson-image.webp",
    width: 780,
    height: 1624,
    alt: "CareCourses mobile lesson with a caregiver photograph and lesson controls",
  },
  courseProgress: {
    src: "/images/care-courses/course-progress.webp",
    width: 750,
    height: 2364,
    alt: "Caregiver course progress showing the current module, completed modules and exam attempts",
  },
} satisfies Record<string, PortfolioImage>;

export const coverScreens = [assets.teamDashboard, assets.lessonVideo] as const;
