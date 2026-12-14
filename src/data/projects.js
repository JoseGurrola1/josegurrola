// Each object = one project in "Selected work". To add a project, copy a block and edit it.
// The first project is the one shown by default, so put your best one first.
// Leave a link as "" to hide it.
//
// Fields:
//   title, summary, label, contribution, tech, live, code — shown on the left.
//   contributions (optional) — groups shown under "View contributions".
//   stats (optional) — numbers shown at the end of the contributions panel.
//   screenshots (optional) — the carousel on the right. Put files in /public/images/<project>/
//     and list them in order. width/height are the image's real pixel size (prevents layout shift).
//   image (optional) — a single preview image, used when there are no screenshots.
export const projects = [
  {
    title: "ATX Food Relay",
    summary:
      "A food accessibility platform connecting Austin residents with 84 food hubs, 62 partner organizations, and 24 ZIP-code communities.",
    label: "Software Engineering Course · Team of 5",
    contribution:
      "I deployed the application on AWS Amplify, built six interactive data visualizations using Recharts, implemented verified language support filtering, and developed a caching proxy for external data integration.",
    tech: ["React", "Recharts", "AWS Amplify", "Postman"],
    live: "https://atxfoodrelay.me/",
    code: "",
    contributions: [
      {
        heading: "Cloud Deployment",
        items: [
          "Deployed the application using AWS Amplify.",
          "Configured a custom domain and HTTPS.",
          "Configured scoped AWS and domain access for API deployment.",
        ],
      },
      {
        heading: "Data Visualization",
        items: [
          "Built two visualization pages containing six charts.",
          "Integrated Recharts into the frontend.",
          "Implemented code splitting for visualization pages.",
        ],
      },
      {
        heading: "Frontend Development",
        items: [
          "Implemented verified language support filtering.",
          "Implemented reporting for outdated food hub information.",
          "Added printable visit summaries.",
          "Refactored frontend code into reusable components and hooks.",
        ],
      },
      {
        heading: "API Integration",
        items: [
          "Developed a caching proxy for FoodBridge data.",
          "Published and maintained Postman API documentation.",
        ],
      },
      {
        heading: "Team Leadership",
        items: [
          "Led Phase III development.",
          "Planned and assigned development issues.",
          "Reviewed and merged team contributions.",
        ],
      },
    ],
    statsHeading: "Individual Repository Statistics",
    stats: [
      { value: "158", label: "commits" },
      { value: "106", label: "issues" },
      { value: "126", label: "credited unit tests" },
    ],
    screenshots: [
      {
        src: "/images/atx-food-relay/home.webp",
        width: 1894,
        height: 795,
        caption: "Homepage and neighborhood map",
        alt: "ATX Food Relay homepage with its introduction and a map highlighting an Austin neighborhood",
      },
      {
        src: "/images/atx-food-relay/filters.webp",
        width: 1918,
        height: 829,
        caption: "Search and advanced filtering",
        alt: "Food Hubs page with a search box and filters for assistance type, ZIP code, cost, mobility and language support",
      },
      {
        src: "/images/atx-food-relay/hub-map.webp",
        width: 1893,
        height: 831,
        caption: "Food hub location and transportation options",
        alt: "Food hub page for Alamo Recreation Center with a street map and walking and transit links",
      },
      {
        src: "/images/atx-food-relay/hub-details.webp",
        width: 1900,
        height: 829,
        caption: "Food assistance and community information",
        alt: "Food hub details listing the type of assistance, address, programs and census data for its ZIP code",
      },
      {
        src: "/images/atx-food-relay/need-vs-access.webp",
        width: 1896,
        height: 825,
        caption: "Food accessibility versus community poverty rates",
        alt: "Bubble chart plotting each community's poverty rate against its number of food hubs",
      },
      {
        src: "/images/atx-food-relay/hubs-by-zip.webp",
        width: 1918,
        height: 834,
        caption: "Food hub distribution by ZIP code",
        alt: "Bar chart showing the number of food hubs in each Austin ZIP code",
      },
      {
        src: "/images/atx-food-relay/assistance-types.webp",
        width: 1894,
        height: 825,
        caption: "Distribution of food assistance types",
        alt: "Donut chart showing the share of food hubs offering each type of food assistance",
      },
      {
        src: "/images/atx-food-relay/partners.webp",
        width: 1918,
        height: 813,
        caption: "Partner organizations and geographic locations",
        alt: "Partners page with cards for partner organizations, each with a map of its location",
      },
      {
        src: "/images/atx-food-relay/directory.webp",
        width: 1918,
        height: 822,
        caption: "Connected resource directory",
        alt: "Directory overview with counts of 84 food hubs, 62 partners and 24 communities and a site-wide search",
      },
      {
        src: "/images/atx-food-relay/about.webp",
        width: 1918,
        height: 832,
        caption: "Project overview and team repository statistics",
        alt: "About page with the project's purpose, project links and team repository statistics",
      },
    ],
  },
  {
    title: "FindMyVibe",
    summary:
      "An AI-powered, Akinator-style game: answer a few playful questions and Puss in Boots guesses a real place nearby, for you or your whole group.",
    label: "HackTX 2026 · Team of 3",
    contribution:
      "I deployed the app on AWS EC2 behind Caddy with automatic HTTPS, built the real-time Group Mode with live voting, and added fallbacks and rate limiting so it keeps working during API outages and public traffic.",
    tech: ["Next.js", "FastAPI", "Gemini API", "SerpApi", "AWS EC2"],
    live: "https://findmyvibe.tech/",
    code: "https://github.com/JoseGurrola1/FindMyVibe",
    contributions: [
      {
        heading: "Deployment",
        items: [
          "Deployed the Next.js and FastAPI app on AWS EC2 behind Caddy with automatic HTTPS.",
          "Scripted server setup so each release ships with one command in about 3 minutes.",
        ],
      },
      {
        heading: "Group Mode",
        items: [
          "Built real-time Group Mode for up to 8 players with rooms, per-player tokens, and live sync.",
          "Used Gemini to merge everyone's answers into 3 picks, with a line per person on why each fits.",
          "Added live voting, with ties settled by a coin flip.",
        ],
      },
      {
        heading: "Game Experience",
        items: [
          "Built the one-box \"what, where & when\" start screen and hints for typed answers.",
          "Skipped places closed at the requested time and showed opening hours on every card.",
          "Added the walking-cat loading animation and the app's own cat mascot.",
        ],
      },
      {
        heading: "Reliability & Security",
        items: [
          "Added fallbacks so a turn never fails when Gemini or Google Maps results are down.",
          "Rate-limited the API per visitor (100 requests/min) to protect API quota.",
          "Kept the SerpApi key out of error messages and logs.",
        ],
      },
    ],
    statsHeading: "Repository Statistics",
    stats: [
      { value: "22", label: "of 32 commits" },
      { value: "157", label: "pytest tests" },
      { value: "8", label: "players per party" },
    ],
    screenshots: [
      {
        src: "/images/findmyvibe/home.webp",
        width: 1568,
        height: 671,
        caption: "One-box start screen",
        alt: "Find My Vibe start screen with a what, where and when box reading 'live music in Austin tonight'",
      },
      {
        src: "/images/findmyvibe/question.webp",
        width: 1568,
        height: 671,
        caption: "Puss asks adaptive questions",
        alt: "Clue 1: Puss in Boots asks what kind of live music vibe the player wants, with four choices and a box to type your own",
      },
      {
        src: "/images/findmyvibe/loading.webp",
        width: 1568,
        height: 671,
        caption: "Searching for real places",
        alt: "Loading screen with the walking cat mascot and the line 'Puss is exploring the realm'",
      },
      {
        src: "/images/findmyvibe/reveal.webp",
        width: 1568,
        height: 671,
        caption: "A real place, today's hours, and why it fits",
        alt: "Reveal card for Austin Garden & Studio with a photo, tonight's opening hours and Puss's reason it matches",
      },
      {
        src: "/images/findmyvibe/not-my-vibe.webp",
        width: 1568,
        height: 671,
        caption: "Telling Puss what was off",
        alt: "Screen asking what was wrong with the suggested venue, with reasons like too crowded or too costly",
      },
      {
        src: "/images/findmyvibe/follow-up.webp",
        width: 1568,
        height: 671,
        caption: "A smarter follow-up question",
        alt: "Clue 4: after a rejection, Puss asks what the next spot should lean toward, such as quieter or cheaper",
      },
      {
        src: "/images/findmyvibe/group-lobby.webp",
        width: 1568,
        height: 671,
        caption: "Group lobby with an invite code",
        alt: "Group lobby showing party code VIBE-LVG8 and two adventurers, Jose and Maya",
      },
      {
        src: "/images/findmyvibe/group-picks.webp",
        width: 1568,
        height: 671,
        caption: "Three group picks with a reason for each person",
        alt: "Puss found 3 spots for the party (two brewpubs and a restaurant), each card showing hours, a summary and a line for Jose and for Maya",
      },
      {
        src: "/images/findmyvibe/group-winner.webp",
        width: 1568,
        height: 671,
        caption: "The party's live vote result",
        alt: "The party has chosen: Hold Out Brewing wins with 2 votes, with a line for Jose and for Maya on why it fits",
      },
    ],
  },
];
