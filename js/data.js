/* =========================================================================
   YOUR PORTFOLIO CONTENT
   -------------------------------------------------------------------------
   This is the only file you need to edit. Everything on the site (desktop,
   folders, resume, journey wizard, terminal, etc.) is generated from it.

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
    fullName: "Sunil Singh",             // full name (resume header)
    role: "Software Developer",
    location: "Chandigarh, India",
    email: "sunilsingh81188@gmail.com",
    phone: "",                           // optional, e.g. "+91 98765 43210"
    avatar: "",                          // optional photo, e.g. "assets/me.jpg"
    resumePdf: "assets/Sunil-Singh-Software-Developer.pdf",
    tagline: "I build secure, reliable backends with Java and Spring Boot.",
    status: "Backend Developer at Vibe Internet Solutions",
    // One-paragraph summary used at the top of the resume
    summary:
      "Backend developer building Java and Spring Boot REST APIs for a banking platform, with a 6-month SDE internship on AWS, Docker, Kubernetes and CI/CD. Co-built 100+ REST APIs with SAML2 SSO, RBAC and core banking integration.",
  },

  /* Contact form ("Contact Me" window).
     - Leave web3formsKey empty: "Send" opens Gmail in a new browser tab
       with your address, subject and message already filled in.
     - With a key from https://web3forms.com, messages are sent DIRECTLY
       from the portfolio to your inbox. */
  contactForm: {
    web3formsKey: "95977c48-5039-42c0-8883-d63e0cbd209e",
  },

  /* Paragraphs for "About Me" */
  about: [
    "Hi! I'm Sunil, a backend developer from Chandigarh. I build Java and Spring Boot systems that have to be secure and reliable — the kind a bank runs on.",
    "At Vibe Internet Solutions I co-built the backend of an internal banking platform: 100+ REST APIs, SAML2 single sign-on, role-based access control and Core Banking System integration. Before that, as an SDE intern at Quark Software, I worked on the cloud side: CI/CD pipelines, Terraform, Docker, Kubernetes and cutting AWS costs.",
    "I enjoy owning things end to end, from the API and the database to the pipeline that ships it. Outside work I build side projects like GennieReply and solve problems on LeetCode.",
  ],

  /* Shown in System Properties as fun "hardware specs" */
  facts: [
    { label: "Processor", value: "Java Virtual Brain @ 3.0 GHz" },
    { label: "Memory", value: "100+ REST APIs and counting" },
    { label: "Cooling", value: "Chai (liquid cooled)" },
    { label: "Uptime", value: "Always learning" },
  ],

  /* Hobbies, shown in About Me under "When I'm not coding". Empty = hidden. */
  interests: [],

  /* Social / external links. They appear in Contact, Links folder, resume */
  links: [
    { label: "GitHub", url: "https://github.com/sunilsingh203", icon: "code" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/sunil-singh-326992363", icon: "briefcase" },
    { label: "LeetCode", url: "https://leetcode.com/u/sunilSinghzzzizzz/", icon: "code" },
    { label: "Website", url: "https://my-personal-site-peachsigma.vercel.app", icon: "globe" },
  ],

  /* Work experience (most recent first) */
  experience: [
    {
      company: "Vibe Internet Solutions Pvt Ltd",
      role: "Backend Developer",
      period: "Jul 2026 – Present",
      location: "Mohali",
      summary: "Backend of an internal banking platform, co-built with one other engineer.",
      points: [
        "Co-built 100+ REST APIs (team total) for payment collection, approvals, user/role management and client configuration.",
        "Built SAML2 SSO authentication with database-driven role-based access control (RBAC).",
        "Built the transaction/payment flow and integrated the bank's Core Banking System (CBS) with the platform.",
        "Built the maker-checker approval workflow with segregation-of-duty checks.",
        "Built the backend for the admin dashboard on Spring Boot and MySQL.",
      ],
      tech: ["Java", "Spring Boot", "Spring Security (SAML2)", "MySQL", "Flyway"],
    },
    {
      company: "Quark Software Inc.",
      role: "SDE Intern",
      period: "Jan 2026 – Jun 2026",
      location: "Mohali",
      summary: "Cloud and DevOps internship: pipelines, infrastructure as code and cost optimisation.",
      points: [
        "Built CI/CD pipelines for 4+ projects using Azure DevOps and GitHub Actions.",
        "Automated Amazon ECR cleanup with a Python script that filters out unused images, lowering storage cost.",
        "Provisioned 10+ AWS resources with Terraform and built 3+ custom AMIs, replacing ~20 minutes of manual setup with a one-click launch.",
        "Cut NAT Gateway cost by ~55% (~$32 to ~$14) by analysing traffic patterns, adding VPC endpoints and optimising routing.",
      ],
      tech: ["AWS", "Terraform", "Kubernetes", "Docker", "Azure DevOps", "GitHub Actions", "Python"],
    },
  ],

  /* Projects. Each becomes a "ProjectName.exe" in the Projects folder */
  projects: [
    {
      name: "GennieReply",
      tagline: "AI email assistant that writes replies inside Gmail and Outlook",
      year: "2025",
      type: "AI tool + Chrome extension",
      role: "",
      status: "Published on the Chrome Web Store",
      description:
        "An AI email reply generator built on the Gemini API and served through a Spring Boot REST backend. A Chrome extension adds context-aware reply suggestions right inside Gmail and Outlook.",
      highlights: [
        "Gemini API (LLM) integration behind a Spring Boot REST backend",
        "Chrome extension published on the Chrome Web Store, generating replies inline in Gmail and Outlook",
        "Backend dockerised and deployed on Azure, tested across environments before release",
      ],
      tech: ["Spring Boot", "Gemini API", "Chrome Extension", "Docker", "Azure"],
      image: "",            // e.g. "assets/projects/gennie-reply.png"
      github: "",
      live: "",             // e.g. the Chrome Web Store link
    },
    {
      name: "OptiCloud",
      tagline: "Azure cost optimisation platform",
      year: "2026",
      type: "Cloud tool",
      role: "",
      status: "",
      description:
        "A Python platform that audits Azure VM, storage and networking usage and finds wasteful resources, tested on a personal Azure account.",
      highlights: [
        "Automated detection-and-remediation workflows for wasteful resources",
        "Historical cost tracking and dashboards",
        "Built on the Azure Cost Management APIs, with infrastructure in Terraform",
      ],
      tech: ["Python", "Azure", "Terraform", "Azure Cost Management APIs"],
      image: "",
      github: "",
      live: "",
    },
  ],

  /* Skills. level = 0–100 (shown as a retro progress bar)
     Each skill gets its logo automatically from its name (React, Python,
     Docker, AWS, ...). "Git & GitHub" shows both logos. To pick a logo
     yourself add  icon: "react"  (any name from https://devicon.dev),
     icon: "assets/my-logo.png", or  icons: ["html5", "css3"]. */
  skills: [
    {
      category: "Languages",
      items: [
        { name: "Java", level: 90 },
        { name: "Python", level: 75 },
        { name: "JavaScript", level: 65 },
      ],
    },
    {
      category: "Backend",
      items: [
        { name: "Spring Boot", level: 92 },
        { name: "Spring Security (SAML2)", level: 85 },
        { name: "REST APIs", level: 90 },
        { name: "API auth & RBAC", level: 85, icon: "settings" },
        { name: "Flyway", level: 70, icon: "database" },
        { name: "Gemini API (LLM)", level: 70, icon: "api" },
      ],
    },
    {
      category: "Frontend",
      items: [
        { name: "React", level: 65 },
      ],
    },
    {
      category: "Databases",
      items: [
        { name: "MySQL", level: 85 },
        { name: "MongoDB", level: 65 },
      ],
    },
    {
      category: "Cloud & DevOps",
      items: [
        { name: "AWS (EC2, S3, VPC, IAM, ECR)", level: 80 },
        { name: "Azure", level: 75 },
        { name: "Docker", level: 85 },
        { name: "Kubernetes", level: 75 },
        { name: "Helm", level: 60 },
        { name: "Terraform", level: 75 },
        { name: "CI/CD (GitHub Actions, Azure DevOps)", level: 80, icons: ["githubactions", "azuredevops"] },
      ],
    },
    {
      category: "Tools",
      items: [
        { name: "Git & GitHub", level: 85 },
        { name: "Maven", level: 80 },
        { name: "Postman", level: 85 },
        { name: "Linux", level: 75 },
      ],
    },
  ],

  education: [
    {
      school: "Chandigarh College of Engineering & Technology (Degree Wing), Panjab University",
      degree: "B.E. in Computer Science and Engineering",
      period: "2022 – 2026",
      location: "Chandigarh",
      details: [],
    },
  ],

  certificates: [],

  /* "My Journey" — shown as a step-by-step Setup Wizard.
     unlocked = skills "installed" at that step (optional) */
  journey: [
    {
      year: "2022",
      title: "Started Computer Science",
      text: "Joined the B.E. in Computer Science and Engineering at CCET, Panjab University, Chandigarh.",
      unlocked: ["Java", "Problem solving"],
    },
    {
      year: "2025",
      title: "Shipped GennieReply",
      text: "Built an AI email assistant on the Gemini API with a Spring Boot backend, and published its Chrome extension on the Chrome Web Store.",
      unlocked: ["Spring Boot", "Gemini API", "Docker", "Azure"],
    },
    {
      year: "Jan 2026",
      title: "SDE Intern at Quark Software",
      text: "Built CI/CD pipelines, provisioned AWS with Terraform and cut NAT Gateway cost by ~55%.",
      unlocked: ["AWS", "Terraform", "Kubernetes", "CI/CD"],
    },
    {
      year: "2026",
      title: "Graduated",
      text: "Completed my B.E. in Computer Science and Engineering from Panjab University.",
      unlocked: ["B.E. CSE"],
    },
    {
      year: "Jul 2026",
      title: "Backend Developer at Vibe",
      text: "Co-building the backend of a banking platform: 100+ REST APIs, SAML2 SSO, RBAC and Core Banking integration.",
      unlocked: ["Spring Security", "RBAC", "Banking systems"],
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
      name: "NullPointerException.log",
      content: "Exception in thread \"main\" java.lang.NullPointerException\n    at Life.getSleep(Life.java:42)\n\nFixed with Optional.ofNullable(coffee).",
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
