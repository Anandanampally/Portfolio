export const profile = {
  name: "Ananda Annampali",
  role: "Senior Software Engineer",
  location: "Mumbai, India",
  email: "anandanampally84@gmail.com",
  experience: "7+",
  headline: "Engineering interfaces for complex ideas.",
  intro:
    "I build scalable interfaces, solve complex UI challenges, and improve the performance of data-intensive applications with React, TypeScript and enterprise frontend engineering.",
  // Add your real profile URLs here. Buttons stay hidden until a URL is supplied.
  githubUrl: "",
  linkedInUrl: "",
};

export const career = [
  {
    id: "hudl",
    period: "Aug 2017 — Jan 2019",
    company: "Hudl",
    role: "Sports video analysis operations",
    description:
      "Managed and prioritized the work queue, gathered client requirements, analyzed games, and quality-checked footage after tagging.",
    tags: ["Operations", "Client requirements", "Quality assurance"],
  },
  {
    id: "cybage",
    period: "Apr 2019 — Sep 2022",
    company: "Cybage Software",
    role: "Frontend development",
    description:
      "Worked in React across hooks, Redux, forms and routing, REST integrations and unit testing. Contributed to Agile/Scrum delivery, requirements discussions and demos with business teams.",
    tags: ["React", "Redux", "REST APIs", "Unit testing"],
  },
  {
    id: "mediaocean",
    period: "Sep 2022 — Present",
    company: "Mediaocean",
    role: "Senior Software Engineer · one product ecosystem",
    description:
      "Continued working on enterprise campaign planning and buying applications, first through QBurst and then directly at Mediaocean.",
    tags: ["Campaign Management", "Plan to Buy", "Buy TV", "Campaign Flighting", "Scenario management", "Historical rate details"],
    chapters: [
      {
        label: "Through QBurst",
        dates: "Sep 19, 2022 — Aug 19, 2025",
        detail: "Software Engineer on the Mediaocean client account, working on enterprise campaign planning and buying applications as a service-company engagement.",
      },
      {
        label: "Direct at Mediaocean",
        dates: "Aug 20, 2025 — Present",
        detail: "Senior Software Engineer, on the same product ecosystem built in since 2022.",
      },
    ],
  },
];

export const projects = [
  {
    number: "01",
    title: "Engineering complex enterprise data grids",
    category: "Enterprise UI · Data-intensive applications",
    summary: "Spreadsheet-style experiences where planners edit large sets of campaign and media plan lines.",
    challenge: "Cells need to remain editable, validated and synchronized with server data while scrolling and rendering stay smooth on a shared grid layer built on Handsontable.",
    approach: "Implemented custom cell renderers, grid event handling, conditional editability and row-level validation, and helped move screens from an older grid implementation to a newer one.",
    stack: ["Handsontable", "React hooks", "Custom renderers", "Grid events", "Validation"],
    outcome: "More predictable editing behavior and a cleaner migration path off the older grid. Extended a shared grid layer; did not build the library.",
  },
  {
    number: "02",
    title: "Optimizing React performance in data-intensive apps",
    category: "Performance · React",
    summary: "Improving interactions on screens that re-render during typing, scrolling and live edits.",
    challenge: "Unnecessary re-renders, repeated calculations and duplicate API calls made interactions feel heavy.",
    approach: "Profiled bottlenecks, then applied memoization to components and derived data, stabilized callbacks and refs, debounced high-frequency events, and reused cached data rather than refetching.",
    stack: ["React.memo", "useMemo", "useCallback", "useRef", "React Query"],
    outcome: "Smoother scrolling and editing, with fewer redundant renders and requests.",
  },
  {
    number: "03",
    title: "Building reusable frontend architecture",
    category: "Architecture · Maintainability",
    summary: "Making a large, multi-module React codebase easier for several engineers to maintain.",
    challenge: "Business logic tangled into components made reuse slow and changes risky.",
    approach: "Extracted custom hooks, separated business logic from presentation, stabilized references and composed small memoized components.",
    stack: ["Custom hooks", "React", "TypeScript", "Component composition"],
    outcome: "Code that is easier to read, test and change.",
  },
  {
    number: "04",
    title: "Implementing complex business validation",
    category: "Business logic · Data integrity",
    summary: "Modeling interdependent rules in campaign planning interfaces.",
    challenge: "Market, daypart and ad-size dependencies, linked objectives and special cases such as hiatus rows determine what is editable and valid.",
    approach: "Expressed rules as explicit, testable functions that drive cell editability and validation messages at the point of editing.",
    stack: ["TypeScript", "Pure validation functions", "Grid metadata", "Unit tests"],
    outcome: "Rules live in one place and are easier to verify and extend.",
  },
  {
    number: "05",
    title: "Modernizing frontend testing",
    category: "Testing · Quality",
    summary: "Moving component tests away from implementation details and toward user behavior.",
    challenge: "Enzyme tests tied to implementation details broke on harmless refactors.",
    approach: "Migrated suites to React Testing Library with Jest, asserting what users see and do, and using tests as regression checks when debugging production issues.",
    stack: ["Jest", "React Testing Library", "Regression testing"],
    outcome: "Tests that survive refactoring and describe behavior.",
  },
  {
    number: "06",
    title: "API integration and data contract evolution",
    category: "APIs · Data contracts",
    summary: "Keeping UI behavior stable as scenario and media plan line APIs evolved.",
    challenge: "Payload shapes and API versions changed underneath the UI.",
    approach: "Introduced DTOs and transformation functions between APIs and components, and managed server state with React Query.",
    stack: ["REST", "Axios", "DTOs", "React Query", "TypeScript"],
    outcome: "Contract changes land in one mapping layer instead of rippling through components.",
  },
];

export const skillGroups = [
  { title: "Core frontend", items: ["React", "TypeScript", "JavaScript ES6+", "Next.js", "HTML5", "CSS3", "Bootstrap", "Redux"] },
  { title: "Enterprise UI & grids", items: ["Handsontable", "Custom renderers", "Grid events", "Validation", "Component architecture"] },
  { title: "Performance", items: ["React.memo", "useMemo", "useCallback", "useRef", "useLayoutEffect", "Debouncing", "Caching"] },
  { title: "State & data", items: ["React Query", "REST APIs", "Axios", "DTOs", "Data transformation"] },
  { title: "Testing & tools", items: ["Jest", "React Testing Library", "Chrome DevTools", "Webpack", "Git", "Bitbucket", "Jira", "SonarQube", "VS Code"] },
  { title: "Working knowledge", items: ["Angular", "jQuery", "PHP", "Laravel", "Symfony", "Java basics", "Spring MVC", "Hibernate", "MySQL", "PostgreSQL", "MongoDB"] },
];

export const principles = [
  "Build for maintainability, not just immediate delivery.",
  "Optimize based on actual bottlenecks.",
  "Keep components predictable and reusable.",
  "Treat business logic as seriously as UI design.",
  "Write code that other engineers can understand.",
  "Build accessible and responsive experiences.",
  "Prefer simple solutions over unnecessary complexity.",
];
