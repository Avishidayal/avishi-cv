// Resume content, taken from Avishi_Dayal_Resume.pdf. Edit this one file; the page rebuilds from it.

export const profile = {
  name: 'Avishi Dayal',
  first: 'Avishi',
  title: 'Analyst',
  tagline: 'Enterprise & Citrix CVAD (Citrix Virtual Apps and Desktops) Support',
  location: 'Lucknow, India',
  summary:
    'Analyst with hands-on experience supporting enterprise and select customers across Citrix CVAD environments. Skilled in direct customer communication, troubleshooting and escalation handling under ITIL-based incident management, with exposure to Citrix MCS, PVS and FAS within CVAD deployments. Working knowledge of Active Directory, networking fundamentals and programming (Python, Java). Comfortable working under pressure across high ticket volumes while keeping resolution within SLA.',
  // phrases that rotate in the hero
  focus: [
    'Citrix CVAD support',
    'ITIL incident management',
    'clear customer communication',
    'calm under high ticket volumes',
    'Python & Java',
  ],
  links: {
    email: 'dayalavishirthumb@gmail.com',
    phone: '+91 73177 55315',
  },
};

export const stats = [
  { value: 3, label: 'roles & internships' },
  { value: 5, label: 'projects built' },
  { value: 4, label: 'certifications' },
  { value: 2, label: 'languages' },
];

export type Experience = { role: string; company: string; place: string; period: string; points: string[] };

export const experience: Experience[] = [
  {
    role: 'Analyst',
    company: 'HCLTech',
    place: 'Lucknow',
    period: 'Present',
    points: [
      'Support enterprise and select customers on CVAD (Citrix Virtual Apps and Desktops) environments, talking with them directly to understand issues, troubleshoot and escalate to L2/L3 teams when required.',
      'Work with, and keep learning, Citrix technologies including MCS, PVS and FAS across enterprise CVAD environments.',
      'Follow ITIL-based incident management to prioritise, track and resolve CVAD cases within SLA.',
      'Keep accurate case documentation in Excel and OneNote for tracking, reference and team handover.',
      'Handle high-pressure, high-volume ticket queues while keeping SLA compliance and customer satisfaction.',
      'Use Splunk, Obelisk and CDFControl for log analysis and diagnostics during CVAD troubleshooting.',
      'Support Active Directory user access provisioning and validation as part of case resolution.',
      'Coordinate with cross-functional and L2/L3 teams in Agile/Scrum-aligned support cycles to close out recurring CVAD issues.',
    ],
  },
  {
    role: 'Web Developer',
    company: 'Defense Research and Development Organization (DRDO)',
    place: 'Lucknow',
    period: 'Jul 2023 — Aug 2023',
    points: ['Implemented registration and login with JWT authentication using Spring Boot.'],
  },
  {
    role: 'Front End Developer',
    company: 'Hindustan Aeronautics Limited (HAL)',
    place: 'Lucknow',
    period: 'Jun 2022 — Jul 2022',
    points: ['Worked on the front end of a task management system built for internal office use.'],
  },
];

export type Project = { name: string; period: string; blurb: string; tags: string[] };

export const projects: Project[] = [
  {
    name: 'Product Review Analysis for Genuine Rating',
    period: 'Jul 2023 — Apr 2024',
    blurb:
      'A sentiment analysis system that finds the hidden emotions in user comments to rate products, combining rule-based (VADER) and machine-learning (RoBERTa) methods for a fuller read of customer sentiment.',
    tags: ['Sentiment analysis', 'VADER', 'RoBERTa'],
  },
  {
    name: 'Age & Gender Detection, With or Without a Mask',
    period: 'Feb 2023 — May 2023',
    blurb: 'Extended the face-mask project with a model that detects age and gender alongside mask status.',
    tags: ['Computer vision', 'Deep learning'],
  },
  {
    name: 'Face Mask Detection',
    period: 'Sep 2022 — Dec 2022',
    blurb: 'Built, with two teammates, a working system that detects whether a person is wearing a face mask, deployable on an IoT device.',
    tags: ['Computer vision', 'IoT', 'Team of 3'],
  },
  {
    name: 'Image to Pencil Sketch',
    period: 'Mar 2022 — May 2022',
    blurb: 'A Python system that turns photos into pencil-sketch drawings, in a style that aims for natural, expressive results.',
    tags: ['Python', 'Image processing'],
  },
];

export const skills: { group: string; items: string[] }[] = [
  { group: 'Citrix', items: ['CVAD', 'MCS', 'PVS', 'FAS', 'StoreFront', 'VDA', 'Citrix Cloud'] },
  { group: 'Systems & Networking', items: ['Active Directory', 'GPO', 'DNS', 'DHCP', 'TCP/IP', 'Windows Server', 'MS365'] },
  { group: 'Logs & Monitoring', items: ['Splunk', 'Obelisk', 'CDFControl'] },
  { group: 'Methodologies', items: ['ITIL Framework', 'Agile / Scrum', 'Root Cause Analysis'] },
  { group: 'Programming', items: ['Python', 'Java', 'JavaScript', 'PHP', 'HTML', 'CSS'] },
  { group: 'Databases', items: ['SQL Server', 'Oracle SQL'] },
  { group: 'Tools & Office', items: ['JIRA', 'Confluence', 'Slack', 'Advanced Excel', 'PowerPoint'] },
  {
    group: 'Soft skills',
    items: ['Customer communication', 'Escalation handling', 'Working under pressure', 'Documentation', 'Stakeholder coordination'],
  },
];

export type Education = { degree: string; school: string; detail: string; period: string };

export const education: Education[] = [
  { degree: 'B.Tech, Computer Science & Engineering', school: 'Galgotias University, Greater Noida', detail: 'CGPA 7.41', period: 'Present' },
  { degree: 'ISC, Class XII (PCM)', school: 'City Montessori School, Lucknow', detail: '85%', period: '2020' },
  { degree: 'ICSE, Class X', school: 'City Montessori School, Lucknow', detail: '84.2%', period: '2018' },
];

export const certifications = [
  { name: 'DSA using Python', by: 'Infosys' },
  { name: 'SQL Database Design', by: 'Oracle' },
  { name: 'Data Modeling with Knowledge Studio — Intermediate', by: 'Altair University' },
  { name: 'Student Ambassador Challenge: Software Developer', by: 'Microsoft Learn' },
];

export const languages = ['English', 'Hindi'];
export const hobbies = ['Writing', 'Reading', 'Oratory', 'Data Analysis', 'Software Development'];
