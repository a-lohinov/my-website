export const email = "alex@lohinov.com";

export const projects = [
  { slug: "roxfit", name: "Roxfit" },
  { slug: "valorx", name: "Valorx Wave" },
  { slug: "mobileriz", name: "Mobileriz" },
  { slug: "care-courses", name: "CareCourses" },
] as const;

export type ProjectPath = `/work/${typeof projects[number]["slug"]}`;

export const services = [
  "Enterprise UX",
  "Mobile App Design",
  "Data Visualization",
  "Design Systems",
  "Prototyping",
  "Usability Testing",
  "Design QA",
];
