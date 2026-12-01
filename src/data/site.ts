// ✏️ ============================================================
//   THIS IS THE MAIN FILE YOU EDIT.
//   Everything about *you* (name, intro, skills, timeline, links)
//   lives here. Projects live in src/content/projects/ instead.
//
//   Rules of thumb:
//   - Text goes between quotes: 'like this'
//   - If your text contains an apostrophe ('), use double quotes
//     around it instead: "I'm a developer"
//   - Every item in a list ends with a comma.
// ===============================================================

export const site = {
  name: 'Daniel Theophanous',
  // Shown in the browser tab and in Google results.
  title: 'Daniel Theophanous – Game Developer',
  description:
    'Portfolio of Daniel, a game developer focused on applied and educational games.',

  // The big headline on the homepage. The *name* part is highlighted automatically.
  role: 'game developer',
  intro:
    'with a passion for applied games that give me the opportunity to make lasting change by combining my creativity and interest in problem solving.',

  // Put your photo in public/images/ and change the file name here.
  portrait: '/images/portrait.jpeg',
  portraitAlt: 'Portrait of Daniel',

  email: 'theodaniel7@web.de',

  // Remove any line you don't need.
  socials: [
    { label: 'GitHub', url: 'https://github.com/d-theophanous' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/daniel-theophanous-700a201b8/' },
    { label: 'itch.io', url: 'https://danitheo.itch.io/' },
  ],
};

// The menu at the top of the page. "href" must match a section id below.
export const nav = [
  { label: 'Projects', href: '/#projects' },
  { label: 'Skills', href: '/#skills' },
  { label: 'About', href: '/#about' },
  { label: 'Timeline', href: '/#timeline' },
  { label: 'References', href: '/#references' },
  { label: 'Hobbies', href: '/#hobbies' },
  { label: 'Contact', href: '/#contact' },
];

export const skills = [
  {
    group: 'Engines & Frameworks',
    items: ['Unity', 'FMOD', 'Riptide (networking)', 'Unreal'],
  },
  {
    group: 'Coding Languages',
    items: ['C#', 'C++', 'Python', 'Java', 'PHP'],
  },
  {
    group: 'Research',
    items: [
      'Experimental design',
      'Statistical analysis',
      'Game-based learning',
    ],
  },
  {
    group: 'Spoken Languages',
    items: ['German – Native', 'English – C1', 'Dutch – B1', 'Greek - A1'],
  },
];

// A few short paragraphs about you. Each string is one paragraph.
export const about = [
  "I just finished my master's in Game and Media Technology at Utrecht University. Funnily enough, my favourite part of my studies was working on an applied game for the mental health organization GGz together with a small group of HKU students. Afterwards, I kept working on applied games for my master's thesis, through which I also learned a lot about inclusive gaming.",
  "Whether it's applied or entertainment games, I want to build experiences that are accessible to everyone.",
  "All of the projects presented here were developed using Unity and C#. Additionally, I have worked with Unreal and C++.",
];

// Newest first. "period" is free text.
export const timeline = [
  {
    period: 'April 2026 – December 2026',
    title: 'Student Assistant for Unity Projects',
    text: "Alongside my studies, I built applications and environments in Unity for the experiments of three master's students in psychology, two of which were conducted at the Utrecht University Museum.",
  },
  {
    period: '2024 – 2026',
    title: 'MSc Game and Media Technology – Utrecht University',
    text: "During this degree, I learned about games in two ways. On the one hand, I took theoretical courses such as game physics, computer vision, and sound and music technology. On the other hand, we had lots of practical courses with group projects, such as serious gaming, computer animation and a small project for an external stakeholder. For my master's thesis, I developed and evaluated Pitch Dark, a collaborative, blind-inclusive music education game for children.",
  },
  {
    period: 'October 2022 – September 2025',
    title: 'Student Assistant at the University of Koblenz for Software Engineering',
    text: 'During these three years, I took part in different projects. Most of my tasks involved managing and maintaining virtual machines as a Linux administrator in Apache CloudStack. Additionally, I set up seminars focused on ethical hacking with Kali Linux and helped students set up their projects.',
  },
  {
    period: 'November 2022 – February 2023',
    title: 'Student Assistant at the University of Koblenz for the Project VISITKO',
    text: 'The project VISITKO aimed to enable visually impaired people to study at the University of Koblenz. My job was to set up object detection with YOLO for a wearable assistive device. Although I struggled a lot with the software and setup at the beginning, I came to enjoy my work after receiving help and guidance from other team members.',
  },
  {
    period: '2020 – 2024',
    title: 'BSc Computer Visualistics – University of Koblenz',
    text: "This was a computer science degree with an additional focus on computer graphics, simulation, image processing and animation. Here, I also took two courses related to game development, which solidified my decision to learn more about it in my master's.",
  },
];

// Reference letters, shown as cards at the bottom of the homepage.
// Clicking a card opens "url": either a PDF you put in public/references/
// (e.g. '/references/jane-doe.pdf') or a link to a full page (e.g. on LinkedIn).
// Remove all entries to hide the section.
export const references = [
  {
    name: 'Prof. Dr. Albert Postma',
    role: 'Professor of Experimental Psychology, Utrecht University',
    quote: 'Daniel has impressed me as an intelligent, open-minded, creative and enthusiastic student. Moreover he needed only minimal instructions to build really impressive experimental tasks. In short, I think Daniel will be an asset to your team.',
    url: '/references/Reference_Student_Assistant.pdf',
  },
];

// Your hobbies, shown as small cards at the very bottom of the homepage.
// "icon" is optional: any emoji works. Remove all entries to hide the section.
export const hobbies = [
  {
    title: 'Sports',
    text: 'I like most racket and ball sports. Currently playing badminton and sometimes squash.',
  },
  {
    title: 'Music',
    text: 'I love listening to music and play it myself. I have been playing guitar for years and covering game and film music is what stuck the most with me.',
  },
  {
    title: 'Arts and Crafts',
    text: 'When it comes to arts and crafts I am somewhat of a hobby collector. Everything that I can make with my hands, I want to try. Most recently, I have picked up embroidery.',
  },
];
