// Professional facts are separate from the three services offered for hire.
export const profile = {
  name: "Sesethu Matyolo",
  brand: "Lions Den Digital",
  degree: "BA in Information Systems",
  university: "Rhodes University",
  location: "Makhanda, Eastern Cape, South Africa",
  email: "matyolosesethu@outlook.com",
  phone: "072 678 7192",
  phoneLink: "tel:+27726787192",
  github: "https://github.com/sethum04",
  linkedin: "https://www.linkedin.com/in/sesethu-matyolo-19820a453",
  cv: "/Sesethu-Matyolo-CV.pdf",
  repository: "https://github.com/sethum04/NathiSiConnected",
};

export const services = [
  {
    id: "web",
    number: "01",
    title: "Website development",
    summary:
      "Responsive websites and PHP applications built around the people using them.",
    tools: ["HTML5", "CSS3", "JavaScript", "PHP"],
    detail:
      "I create websites with HTML5 and CSS3, add interaction with JavaScript, and use PHP when a site needs forms, user accounts, or a database connection.",
    deliverables: [
      "Responsive page layouts for mobile and desktop",
      "Working forms and PHP-backed features where needed",
      "A handover explaining how to update your website",
    ],
    evidence:
      "My NathiSiConnected capstone put these skills into practice.",
  },
  {
    id: "database",
    number: "02",
    title: "SQL & MySQL",
    summary:
      "Well-structured databases and SQL queries that bring the right records into view.",
    tools: ["SQL", "MySQL"],
    detail:
      "I help organise records into related MySQL tables and write SQL queries to retrieve, filter, and summarise the information you need.",
    deliverables: [
      "A relational table structure for your records",
      "SQL queries for repeatable reports",
      "Simple documentation of fields and relationships",
    ],
    evidence:
      "My capstone database work and DBMS coursework put these skills into practice.",
  },
  {
    id: "excel",
    number: "03",
    title: "Excel reporting",
    summary:
      "Organised spreadsheets, useful formulas, and reports that are easy to keep up to date.",
    tools: ["Excel", "Tableau", "Power BI"],
    detail:
      "I use Microsoft Excel to tidy up spreadsheets, give data a consistent structure, and turn records into clear tables, summaries, and charts. I can also present those results in Tableau or Power BI.",
    deliverables: [
      "Clean and consistently arranged worksheets",
      "Formulas and summaries for the questions you need answered",
      "A reusable workbook with instructions for future updates",
    ],
    evidence:
      "As an Academic Computer Literacy tutor, I taught Excel and foundational information management to Extended Studies BA students.",
  },
];

export type Service = (typeof services)[number];
export const tools = [
  { name: "HTML5", service: "web" },
  { name: "CSS3", service: "web" },
  { name: "JavaScript", service: "web" },
  { name: "PHP", service: "web" },
  { name: "MySQL", service: "database" },
  { name: "SQL", service: "database" },
  { name: "Excel", service: "excel" },
  { name: "Tableau", service: "excel" },
  { name: "Power BI", service: "excel" },
];

export const projects = [
  {
    id: "nathisi",
    number: "01",
    title: "NathiSiConnected",
    category: "Group capstone",
    subtitle: "Municipal incident reporting platform",
    summary:
      "A PHP-based reporting platform that connects municipal incidents with the people responsible for resolving them.",
    image: "/images/makhanda2.webp",
    imageAlt:
      "High Street in Grahamstown (Makhanda), Eastern Cape, lined with historic buildings and jacaranda trees",
    imageFit: "cover",
    context:
      "Our five-person capstone team designed and built a platform for reporting and tracking municipal issues. The aim was to make civic reporting clearer for residents and administrators.",
    role: "Reporting interface, administrator wireframes, and system design documentation.",
    contributions: [
      "Built an interactive reporting interface using Google Charts to group incidents by type and priority.",
      "Produced SVG and PNG wireframes and UI specifications for the administrator portal.",
      "Authored sections of the System Design Specification, translating stakeholder requirements into a documented design.",
    ],
    team: "Sesethu Matyolo, Liyema Banzi, Anesu Badalani, Shamain Sibuye, and Karabo Makola.",
    technology: "PHP, JavaScript, SQL, and MySQL",
    url: profile.repository,
  },
];
export type Project = (typeof projects)[number];

export const experience = [
  {
    role: "SRC Media Councillor",
    organisation: "Rhodes University Student Representative Council",
    dates: "Aug 2025 - May 2026",
    description:
      "Led student communications across StudentNews and digital platforms, coordinated the SRC media team, and edited a student publication. I worked between the SRC, University Executive, and Student Parliament to keep the student body informed.",
  },
  {
    role: "Academic Computer Literacy Tutor",
    organisation: "Rhodes University",
    dates: "Feb 2024 - Nov 2025",
    description:
      "Tutored Extended Studies BA students in Microsoft Excel, Word, PowerPoint, and database management concepts. I broke computing tasks into practical, repeatable steps over two academic years.",
  },
  {
    role: "Hall SRC Representative",
    organisation: "Lilian Ngoyi Hall, Rhodes University",
    dates: "Feb 2024 - Nov 2024",
    description:
      "Represented residents on the Hall Committee and advised the Hall Warden on student welfare, residence operations, and community governance.",
  },
  {
    role: "Volunteer, Presenter, Producer & DJ",
    organisation: "Rhodes Music Radio",
    dates: "Jun 2023 - Nov 2024",
    description:
      "Started by cataloguing music metadata in Jazzler, then progressed to presenting, producing, and DJing. The work brought together careful record keeping, broadcast scheduling, and live communication.",
  },
];

export const education = [
  {
    qualification: "Bachelor of Arts in Information Systems",
    institution: "Rhodes University, Makhanda",
    dates: "Feb 2023 - Nov 2026",
    detail:
      "Systems analysis and design, database management, web development, and organisational information flows. Practical work included requirements gathering, wireframing, relational design, and web application development.",
  },
  {
    qualification: "National Senior Certificate",
    institution: "Graeme College School for Boys",
    dates: "2022",
    detail:
      "Served as Head of Services Prefect, with responsibilities in service delivery, coordination, and peer accountability.",
  },
];

export const references = [
  {
    name: "Mbulelo Ntlabati",
    role: "Hall Warden, Lilian Ngoyi Hall",
    email: "m.ntlabathi@ru.ac.za",
    phone: "083 402 3296",
    tel: "+27834023296",
  },
  {
    name: "Edward Willie",
    role: "Teacher & IT, Graeme College",
    email: "e.wille@graemecollege.co.za",
    phone: "",
    tel: "",
  },
  {
    name: "Eric Ernest Ofei",
    role: "Student Development Support Officer, Rhodes University",
    email: "e.ofei@ru.ac.za",
    phone: "+27 82 229 5078",
    tel: "+27822295078",
  },
];
