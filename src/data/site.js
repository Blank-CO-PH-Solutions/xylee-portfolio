// ALL your content lives here. Edit this file to update the site: no HTML needed.
export const site = {
  name: 'Xylee Kirpaul G. Balisi',
  shortName: 'Xylee Balisi',
  role: 'UI Designer',
  company: 'BlankCO PH Solutions',
  headline: 'Interfaces that make the work work better.',
  intro: 'I design in Figma and Canva, and build with HTML, CSS and JavaScript.',
  bio: 'Xylee Kirpaul G. Balisi is the UI Designer at BlankCO PH Solutions, a student-led digital solutions team based in Baggao, Cagayan, Philippines. His work focuses on UI design, Figma, Canva, and HTML.',
  photo: '/images/xylee.webp', // file lives in public/images/

  links: {
    github: 'https://github.com/',  // TODO: put your GitHub profile URL here
    profile: 'https://www.blankcoph.solutions/team/xylee-kirpaul-g-balisi',
    company: 'https://www.blankcoph.solutions/projects',
    contact: 'https://www.blankcoph.solutions/contact-us',
  },

  stats: [
    { value: 'PH', label: 'Baggao, Cagayan' },
    { value: 'BSIT', label: 'Third-year student' },
    { value: 'Figma', label: 'Main design tool' },
    { value: 'HTML/CSS', label: 'Builds what he designs' },
  ],

  skills: ['UI Design', 'Figma', 'Canva', 'HTML', 'CSS', 'JavaScript', 'PHP', 'Database'],

  // To add a project: copy one block, edit it. Add `image: '/images/projects/name.webp'` for a screenshot.
  projects: [
    { title: 'Farmers SRRT', type: 'Web app', year: '2026', image: '',
      description: 'A Laravel system for managing farmer service requests, office routing, referrals, and ratings.',
      repo: 'https://github.com/Blank-CO-PH-Solutions/farmers-srrt', live: '' },
    { title: 'Attendance Checker', type: 'Mobile app', year: '2026', image: '',
      description: 'A Flutter attendance-checking project created by BSIT 3A.',
      repo: 'https://github.com/Blank-CO-PH-Solutions/attendance-checker', live: '' },
    { title: 'Survey Profiling Tool', type: 'Web app', year: '2026', image: '',
      description: 'A family profiling survey application for collecting, managing, and analyzing household data across parishes.',
      repo: 'https://github.com/nathaniel-ramos-dev/survey-profiling-tool', live: 'https://survey-profiling-tool.vercel.app' },
    { title: 'E-Barker', type: 'Web app', year: '2026', image: '',
      description: 'A digital dispatching and terminal fee monitoring system for PUV van operations in Baggao, Cagayan.',
      repo: 'https://github.com/nathaniel-ramos-dev/e-barker', live: 'https://e-barker-app.vercel.app' },
  ],
};
