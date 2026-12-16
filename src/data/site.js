// Your personal info lives here. Edit this file to update the site.
export const site = {
  name: "Jose Gurrola",
  // One line: what you are + what you build
  tagline: "I build full-stack web apps and data tools.",
  email: "jg771244@gmail.com",
  github: "https://github.com/JoseGurrola1",
  linkedin: "https://www.linkedin.com/in/joseagurrola/",
  // Put your resume PDF in the /public folder with this exact name
  resume: "/resume.pdf",
  letterboxd: "https://letterboxd.com/repior/",

  // Search engines and link previews (not shown on the page).
  // Keep url in sync with `site` in astro.config.mjs.
  url: "https://josegurrola.vercel.app",
  // 150-160 characters works best for Google results.
  description:
    "Jose Gurrola, Computer Science student at UT Austin. Full-stack projects including ATX Food Relay and FindMyVibe. Seeking software engineering internships.",
  jobTitle: "Computer Science Student",
  school: "The University of Texas at Austin",
  // 1200x630 preview image in /public. Rebuild it with: node scripts/make-og-image.mjs
  ogImage: "/og-image.png",
  ogImageAlt: "Jose Gurrola. Computer Science @ UT Austin · Full-stack developer",
};

// About section text.
// lead = the bright first line, body = the softer line under it,
// hobbies = small text at the end (the word "Letterboxd" becomes a link to site.letterboxd).
export const about = {
  lead: "I'm a Computer Science student at UT Austin, minoring in Statistics & Data Science.",
  body: "I enjoy building things end to end, from low-level operating system development to full-stack applications deployed on AWS. Currently, I co-lead efforts to improve ATX Food Hub's map experience, and I'm seeking a software engineering internship.",
  hobbies: "Outside of coding, I enjoy watching movies and TV shows (and keeping track of them on Letterboxd), reading manga and occasionally diving into a good book, and playing 8-ball pool.",
};

// Skill pills. Each icon is an SVG in public/icons.
// Keep each group at 6 so the 3-column grid stays even (3 + 3).
export const skills = {
  Languages: [
    { name: "Python", icon: "python" },
    { name: "Java", icon: "java" },
    { name: "TypeScript", icon: "typescript" },
    { name: "JavaScript", icon: "javascript" },
    { name: "C", icon: "c" },
    { name: "SQL", icon: "sql" },
  ],
  "Frameworks & Libraries": [
    { name: "React", icon: "react" },
    { name: "Next.js", icon: "nextjs" },
    { name: "Spring Boot", icon: "spring" },
    { name: "FastAPI", icon: "fastapi" },
    { name: "Flask", icon: "flask" },
    { name: "GraphQL", icon: "graphql" },
  ],
  "Tools & Technologies": [
    { name: "Docker", icon: "docker" },
    { name: "PostgreSQL", icon: "postgresql" },
    { name: "AWS", icon: "aws" },
    { name: "Linux", icon: "linux" },
    { name: "pytest", icon: "pytest" },
    { name: "JUnit", icon: "junit" },
  ],
};
