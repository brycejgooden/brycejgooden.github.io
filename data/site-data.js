/* ==========================================================
   SITE DATA — edit this file to update the portfolio.
   Each section on the home page is drawn from one array below.
   Keep quotes straight (") and put a comma between items.
   See README.md for step-by-step instructions.
   ========================================================== */
window.SITE_DATA = {

  /* ---------- MARKETING IMPACT (home page) ----------
     Every group names the account, source and reporting period.
     To update: change "value" (display text) and, for the counter
     animation, "to" (number), "dec" (decimals), "prefix", "suffix". */
  statGroups: [
    {
      title: "XLLCRIMSON — independent TikTok brand (@xllcrimson)",
      context: "Self-employed creator account built by Bryce since June 2023. Not employer or client work. Source: TikTok Studio analytics, reporting period Nov 25, 2025 – Nov 24, 2026.",
      layout: "six",
      stats: [
        { to: 3.9, dec: 1, suffix: "M", value: "3.9M", label: "Post views (365 days)", highlight: true },
        { to: 3.3, dec: 1, suffix: "M", value: "3.3M", label: "Total viewers (365 days)" },
        { to: 2, dec: 0, suffix: "M", value: "2M", label: "New viewers (365 days)" },
        { to: 257.9, dec: 1, suffix: "K", value: "257.9K", label: "Likes (365 days)" },
        { to: 9.2, dec: 1, suffix: "K", value: "9.2K", label: "Shares (365 days)" },
        { to: 86.1, dec: 1, suffix: "%", value: "86.1%", label: "Of observed traffic came from Search (365 days)", highlight: true }
      ],
      shots: [
        { src: "assets/images/xllcrimson/tiktok-overview.jpg", alt: "TikTok Studio overview screenshot showing 3.9M post views and 257.9K likes for Nov 25, 2025 to Nov 24, 2026" },
        { src: "assets/images/xllcrimson/tiktok-viewers.jpg", alt: "TikTok Studio viewers screenshot showing 3.3M total viewers and 2M new viewers" },
        { src: "assets/images/xllcrimson/tiktok-traffic.jpg", alt: "TikTok Studio traffic source screenshot showing Search at 86.1 percent" }
      ]
    },
    {
      title: "XLLCRIMSON — account snapshot (@xllcrimson)",
      context: "Profile snapshot from the XLLCRIMSON case study, November 2026. Lifetime figure, not tied to the annual window above.",
      layout: "two",
      stats: [
        { to: 18.2, dec: 1, suffix: "K", value: "18.2K", label: "TikTok followers", highlight: true },
        { to: 5.1, dec: 1, suffix: "M", value: "5.1M", label: "Lifetime TikTok likes", highlight: true }
      ],
      shots: [
        { src: "assets/images/xllcrimson/profile.jpg", alt: "TikTok profile screenshot for @xllcrimson showing 18.2K followers and 5.1M likes" }
      ]
    },
    {
      title: "Hunch Studios — creator program content",
      context: "Instagram content created for Hunch Studios' board games. Source: Hunch Studios case study, early channel results, 30-day window, November 2026 snapshot. Sales and conversions are not available and are not claimed.",
      layout: "one",
      stats: [
        { to: 16.5, dec: 1, suffix: "K", value: "16.5K", label: "Instagram views (30 days)", highlight: true }
      ],
      shots: []
    }
  ],

  /* ---------- SECONDARY EXPERIENCE (compact list) ---------- */
  secondaryExperience: [
    { role: "Customer Service Associate", org: "Philly Skateplex", when: "May 2024 – Sep 2024", note: "Gift shop and prize counter; point-of-sale and guest service." },
    { role: "Line Worker", org: "Chipotle", when: "May 2026 – Aug 2026", note: "High-volume order preparation with food safety and service standards." }
  ],

  /* ---------- LEADERSHIP & COMMUNITY ----------
     logo: path in assets/logos/ or null (a name-only card is shown). */
  leadership: [
    { title: "Public Relations Chair", org: "NABA — Thomas Jefferson University Chapter", when: "Sep 2026 – Present", logo: "assets/logos/naba.png", logoAlt: "NABA Inc. logo",
      text: "Manages the chapter's social media and creates promotional content for professional-development and networking events that connect students with career opportunities." },
    { title: "Public Relations Chair", org: "JeffInvest — Thomas Jefferson University Investment Club", when: "Sep 2026 – Present", logo: null,
      text: "Runs club communications and promotional content to build student interest in financial education and investing across campus." },
    { title: "Member, Dean's Board of Advisors", org: "Thomas Jefferson University College of Business", when: "2026 – Present", logo: "assets/logos/tju.png", logoAlt: "Thomas Jefferson University logo",
      text: "Represents the student perspective on the College of Business's future, educational opportunities and professionalism." },
    { title: "Honors Institute Member & Volunteer", org: "Thomas Jefferson University", when: "Aug 2026 – Present", logo: "assets/logos/tju.png", logoAlt: "Thomas Jefferson University logo",
      text: "Member of the Honors Institute, participating in its community engagement and volunteer activities." },
    { title: "Officer", org: "Board Game Club — Thomas Jefferson University", when: "2026 – Present", logo: null,
      text: "Club officer; an extension of the board-game and tabletop interests behind his Hunch Studios work." },
    { title: "Head of Finance", org: "DECA — Central High School Chapter", when: "Aug 2025 – Jun 2026", logo: null,
      text: "Mentored students in financial literacy and supported the chapter Treasurer. Competed at the district level (see Credentials)." },
    { title: "Participant, Achievement Academy", org: "Philadelphia Kappa League", when: "Aug 2024 – Jun 2026", logo: null,
      text: "Youth mentorship and leadership program: leadership and professionalism workshops, career-readiness discussions. A program for young men, not a fraternity membership." },
    { title: "President", org: "Pokémon Club — Central High School", when: "Aug 2022 – Jun 2023", logo: null,
      text: "Founded and organized club activities, tournaments and social sessions; first experience running events and coordinating peers." },
    { title: "Community Service", org: "Memory Lane Club, Library Aide and local events", when: "2022 – 2026", logo: null,
      text: "100+ hours of community service during high school, per his résumé." }
  ],

  /* ---------- CREDENTIALS ----------
     verifyUrl: put a real verification link when you have one; otherwise leave null. */
  certifications: [
    { title: "Inbound Marketing Certification", issuer: "HubSpot Academy", when: "Issued Nov 2026 · Expires Dec 2028", logo: "assets/logos/hubspot.png", logoAlt: "HubSpot Academy badge icon",
      text: "Customer-centric marketing, buyer personas and behavioral marketing methodology.", credentialId: "076f96a5c7f346f29541a51873014df8", verifyUrl: null }
  ],
  education: [
    { title: "B.S. in Marketing, College of Business", issuer: "Thomas Jefferson University", when: "Aug 2026 – May 2030 (expected)", logo: "assets/logos/tju.png", logoAlt: "Thomas Jefferson University logo",
      text: "Honors Institute member. Focus on marketing, business strategy, consumer behavior, branding and professional communication." },
    { title: "High School Diploma", issuer: "Central High School, Philadelphia", when: "Aug 2022 – Jun 2026", logo: null,
      text: "GPA 4.0+. Honor Roll 8th–12th grade; AP U.S. Government and AP Computer Science Principles." }
  ],
  awards: [
    { title: "Bicentennial Scholarship", issuer: "Thomas Jefferson University", when: "Dec 2025", logo: "assets/logos/tju.png", logoAlt: "Thomas Jefferson University logo",
      text: "Scholarship supporting his undergraduate education in the College of Business." },
    { title: "Barnwell Honors Award", issuer: "Listed on LinkedIn profile", when: "", logo: null,
      text: "Honors recognition listed on his LinkedIn profile." },
    { title: "Black History Month Video Contest — Winner", issuer: "Philadelphia Kappa League", when: "2025", logo: null,
      text: "Recognized for creativity and video production in the league's 2025 contest." },
    { title: "DECA District Competition", issuer: "DECA, Central High School", when: "High school", logo: null,
      text: "1st Place, Fashion Show; 2nd Place, Principles of Finance." },
    { title: "Honor Roll", issuer: "Central High School", when: "8th–12th grade", logo: null,
      text: "Consistent academic honors through middle and high school." }
  ],
  coursework: [
    { title: "Microsoft Excel", issuer: "Skill developed in BUS 101 coursework", when: "Thomas Jefferson University", logo: null,
      text: "A skill from university coursework. This is not a Microsoft-issued certification." }
  ],

  /* ---------- SKILLS ---------- */
  skills: [
    { category: "Brand & Creative Strategy", items: ["Brand development", "Creative storytelling", "Content strategy", "Audience positioning", "Visual communication", "Campaign messaging"] },
    { category: "Digital Marketing & Advertising", items: ["Meta Business Suite", "Meta Ads Manager", "Social media marketing", "Inbound marketing", "Organic content distribution", "Paid social campaign planning", "Lead generation", "AI-assisted marketing workflows"] },
    { category: "Analytics & Business", items: ["Microsoft Excel", "Spreadsheet management", "Social media analytics", "Audience segmentation", "Performance measurement", "Market research", "Marketing KPI frameworks"] },
    { category: "Creative Production", items: ["Graphic design", "Short-form video production", "Video editing", "User-generated content", "Social media creative", "Promotional graphics"] },
    { category: "Communications & Leadership", items: ["Public relations", "Community engagement", "Professional outreach", "Event promotion", "Team collaboration", "Student leadership"] }
  ],

  /* ---------- THE CREATIVE LAB ----------
     Add finished concept projects to "projects". When the array has
     items, they replace the "coming soon" card automatically.
     Example item:
       { title: "Concept title", category: "Fashion collection launch",
         summary: "One or two sentences.", url: "creative-lab/concept-name.html",
         image: "assets/images/creative-lab/concept.jpg", alt: "Describe the image" }
     Every project is automatically labeled an unofficial independent concept. */
  creativeLab: {
    projects: [],
    plannedCategories: [
      "Film & television launch campaigns", "Fashion collection launches", "360-degree integrated campaigns",
      "Brand collaborations", "Experiential activations", "Out-of-home concepts",
      "Media planning strategies", "Entertainment promotional tie-ins", "Marketing analytics dashboards"
    ]
  }
};
