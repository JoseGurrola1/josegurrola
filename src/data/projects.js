// Each object = one project in "Selected work". To add a project, copy a block and edit it.
// The first project is the one shown by default, so put your best one first.
// Put screenshots in /public/images (16:10 works best) and reference them like "/images/my-shot.png".
// Leave a link as "" to hide it.
export const projects = [
  {
    title: "Austin Food Access", // TODO: real project name
    summary: "Mapping food insecurity in Austin's underserved communities.", // one short line
    label: "Full-stack SWE team project",
    // TODO: what YOU specifically built. This matters most on a group project.
    contribution: "I designed the REST API and database schema, and built the searchable resource pages.",
    tech: ["React", "Flask", "PostgreSQL"], // TODO: real stack
    image: "/images/placeholder-food.svg",
    live: "", // TODO: live site URL
    code: "", // TODO: GitHub repo URL
  },
  {
    title: "Where To?", // TODO: real project name
    summary: "Answer a few questions, get a place to go.",
    label: "Hackathon project",
    contribution: "I built the question flow and the logic that turns answers into place recommendations.",
    tech: ["JavaScript", "Places API"], // TODO: real stack
    image: "/images/placeholder-whereto.svg",
    live: "",
    code: "",
  },
];
