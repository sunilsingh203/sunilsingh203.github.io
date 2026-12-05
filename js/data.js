/* =========================================================================
   YOUR PORTFOLIO CONTENT
   -------------------------------------------------------------------------
   This is the only file you need to edit. Everything on the site (desktop,
   folders, resume, journey wizard, terminal, etc.) is generated from it.

   Everything below is SAMPLE / PLACEHOLDER data. Replace it with your own.
   Tips:
     - Leave a field as "" (empty) to hide it.
     - Images / PDFs: put the file in the /assets folder and write the path,
       e.g. "assets/resume.pdf" or "assets/projects/shop.png".
     - Icon names you can use: computer, docs, folder, doc, txt, pdf, exe,
       terminal, mail, globe, user, briefcase, journey, skills, education,
       cert, settings, display, image, help, code, rocket, phone, link
   ========================================================================= */

window.PORTFOLIO = {
  /* The "operating system" name shown on boot, start menu, etc.
     name + "OS" + version  ->  "SunilOS 98" */
  os: {
    name: "Sunil",
    version: "98",
    edition: "Portfolio Edition",
  },

  owner: {
    name: "Sunil",                       // short name (used in many places)
    fullName: "Sunil Your-Surname",      // full name (resume header)
    role: "Software Developer",
    location: "Your City, Country",
    email: "sunilsingh81188@gmail.com",
    phone: "",                           // optional, e.g. "+91 98765 43210"
    avatar: "",                          // optional photo, e.g. "assets/me.jpg"
    resumePdf: "",                       // optional, e.g. "assets/resume.pdf"
    tagline: "I build clean, fast and reliable software.",
    status: "Open to new opportunities",
    // One-paragraph summary used at the top of the resume
    summary:
      "Software developer with hands-on experience building web applications end to end — from database design and REST APIs to polished, responsive user interfaces. I care about readable code, good UX and shipping things that work.",
  },

  /* Contact form ("Contact Me" window).
     - Leave web3formsKey empty: "Send" opens Gmail in a new browser tab
       with your address, subject and message already filled in.
     - To receive messages DIRECTLY from the portfolio (visitor just clicks
       Send, nothing else opens), get a free access key:
         1. Go to https://web3forms.com
         2. Enter your email (sunilsingh81188@gmail.com) → "Create Access Key"
         3. Copy the key from the email they send you and paste it below. */
  contactForm: {
    web3formsKey: "95977c48-5039-42c0-8883-d63e0cbd209e",
  },

  /* Paragraphs for "About Me" */
  about: [
    "Hi! I'm Sunil, a software developer who enjoys turning ideas into products people actually use.",
    "I mostly work across the stack: JavaScript / TypeScript on the frontend, Node.js and Python on the backend, and whatever database the problem needs.",
    "When I'm not coding I'm probably learning something new, contributing to side projects, or over-engineering my own portfolio (you're looking at it).",
  ],

  /* Shown in System Properties as fun "hardware specs" */
  facts: [
    { label: "Processor", value: "Curious Brain @ 3.0 GHz" },
    { label: "Memory", value: "64 GB of Stack Overflow answers" },
    { label: "Cooling", value: "Coffee (liquid cooled)" },
    { label: "Uptime", value: "Always learning" },
  ],

  interests: ["Open source", "UI design", "Chess", "Travel", "Music"],

  /* Social / external links. They appear in Contact, Links folder, resume */
  links: [
    { label: "GitHub", url: "https://github.com/your-username", icon: "code" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/your-username", icon: "briefcase" },
    { label: "Website", url: "", icon: "globe" },
  ],

  /* Work experience (most recent first) */
  experience: [
    {
      company: "Company Name",
      role: "Software Developer",
      period: "Jan 2024 – Present",
      location: "City / Remote",
      summary: "One or two lines about the team, product and your impact.",
      points: [
        "Built and shipped feature X used by N users, improving Y by Z%.",
        "Designed REST APIs and database schema for the ABC module.",
        "Reduced page load time by 40% by optimising queries and bundling.",
      ],
      tech: ["React", "Node.js", "PostgreSQL", "AWS"],
    },
    {
      company: "Previous Company",
      role: "Software Developer Intern",
      period: "Jun 2023 – Dec 2023",
      location: "City",
      summary: "What the internship was about.",
      points: [
        "Developed internal dashboard used by the operations team.",
        "Wrote unit and integration tests, raising coverage from 30% to 75%.",
      ],
      tech: ["JavaScript", "Python", "Django"],
    },
  ],

  /* Projects. Each becomes a "ProjectName.exe" in the Projects folder */
  projects: [
    {
      name: "ProjectOne",
      tagline: "A short one-line pitch for the project",
      year: "2025",
      type: "Web application",
      role: "Solo developer",
      status: "Live",
      description:
        "Describe the problem, what you built and why it matters. Two or three sentences are perfect.",
      highlights: [
        "Key feature or technical challenge you solved",
        "Interesting number: users, performance, stars...",
        "Something you learned",
      ],
      tech: ["React", "TypeScript", "Node.js", "MongoDB"],
      image: "",            // e.g. "assets/projects/projectone.png"
      github: "https://github.com/your-username/project-one",
      live: "",             // e.g. "https://projectone.app"
    },
    {
      name: "ProjectTwo",
      tagline: "Another cool thing you built",
      year: "2024",
      type: "Mobile app",
      role: "Frontend developer",
      status: "Completed",
      description: "Short description of the project.",
      highlights: ["Highlight one", "Highlight two"],
      tech: ["React Native", "Firebase"],
      image: "",
      github: "",
      live: "",
    },
    {
      name: "ProjectThree",
      tagline: "A CLI tool / library / experiment",
      year: "2024",
      type: "Open-source tool",
      role: "Author",
      status: "Maintained",
      description: "Short description of the project.",
      highlights: ["Highlight one", "Highlight two"],
      tech: ["Python"],
      image: "",
      github: "",
      live: "",
    },
  ],

  /* Skills. level = 0–100 (shown as a retro progress bar)
     Each skill gets its logo automatically from its name (React, Python,
     Docker, AWS, ...). "HTML & CSS" shows both logos. To pick a logo
     yourself add  icon: "react"  (any name from https://devicon.dev),
     icon: "assets/my-logo.png", or  icons: ["html5", "css3"]. */
  skills: [
    {
      category: "Languages",
      items: [
        { name: "JavaScript / TypeScript", level: 85 },
        { name: "Python", level: 75 },
        { name: "Java", level: 60 },
        { name: "SQL", level: 70 },
      ],
    },
    {
      category: "Frontend",
      items: [
        { name: "React", level: 85 },
        { name: "HTML & CSS", level: 90 },
        { name: "Tailwind CSS", level: 75 },
      ],
    },
    {
      category: "Backend",
      items: [
        { name: "Node.js / Express", level: 80 },
        { name: "REST APIs", level: 80 },
        { name: "PostgreSQL / MongoDB", level: 70 },
      ],
    },
    {
      category: "Tools",
      items: [
        { name: "Git & GitHub", level: 85 },
        { name: "Docker", level: 60 },
        { name: "Linux", level: 65 },
      ],
    },
  ],

  education: [
    {
      school: "Your University",
      degree: "B.Tech in Computer Science",
      period: "2019 – 2023",
      location: "City",
      details: ["CGPA: 8.5 / 10", "Relevant courses: Data Structures, DBMS, Operating Systems"],
    },
  ],

  certificates: [
    { name: "Certificate Name", issuer: "Issuer", year: "2024", url: "" },
  ],

  /* "My Journey" — shown as a step-by-step Setup Wizard.
     unlocked = skills "installed" at that step (optional) */
  journey: [
    {
      year: "2018",
      title: "Hello, World!",
      text: "Wrote my first line of code and got hooked on making the computer do what I want.",
      unlocked: ["Curiosity", "HTML"],
    },
    {
      year: "2019",
      title: "Started Computer Science",
      text: "Joined university and learned the fundamentals: data structures, algorithms and how computers really work.",
      unlocked: ["C", "Data Structures"],
    },
    {
      year: "2021",
      title: "First real project",
      text: "Built and deployed my first full-stack app. Broke production (my own) for the first time, too.",
      unlocked: ["JavaScript", "Node.js", "Git"],
    },
    {
      year: "2023",
      title: "First job in tech",
      text: "Joined a team as an intern and learned what shipping software with other people looks like.",
      unlocked: ["Teamwork", "Code reviews", "React"],
    },
    {
      year: "2024",
      title: "Software Developer",
      text: "Working full time as a developer, owning features end to end and always learning.",
      unlocked: ["System design", "Cloud"],
    },
  ],

  /* Fun files in the Recycle Bin */
  recycleBin: [
    {
      name: "old_portfolio_v1.html",
      content: "<marquee>Welcome to my homepage!!!</marquee>\n\nThis is why we don't look in the Recycle Bin.",
    },
    {
      name: "bugs_i_definitely_fixed.txt",
      content: "1. Works on my machine\n2. Fixed it by turning it off and on again\n3. It's not a bug, it's a feature",
    },
    {
      name: "tabs_vs_spaces.txt",
      content: "Decision: use whatever the formatter says.\nArgument closed.",
    },
  ],

  /* Tips shown in the Welcome window (HTML allowed) */
  tips: [
    "You can drag windows around by their title bar and resize them from the bottom-right corner.",
    "Open <b>Command Prompt</b> and type <b>help</b> for a hacker-style tour of my portfolio.",
    "<b>My Journey</b> tells my story as a Setup Wizard. Click Next to install me on your team.",
    "Right-click the desktop to change the wallpaper, theme or icon size. Or open the <b>Settings</b> icon for everything.",
    "Prefer dark mode? Try the <b>Midnight</b> or <b>Slate</b> theme. There are 9 themes, or press <b>Surprise me!</b> in Settings.",
    "Try <b>Start → Run...</b> and type <b>resume</b>, <b>projects</b> or <b>cmd</b>.",
    "Something deleted lives in the <b>Recycle Bin</b>. Have a peek.",
    "Need a break? The <b>Games</b> folder has <b>Snake</b> and <b>Pairs</b>. Can you beat my high score?",
  ],
};
