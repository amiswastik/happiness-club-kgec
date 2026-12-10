/**
 * Happyness Club KGEC — Central Portal Configuration
 * ---------------------------------------------------
 * Edit this file to swap Google Form URLs, update leadership details,
 * or adjust club domains and social links without touching any HTML or CSS.
 */

const FORM_URLS = Object.freeze({
  FORM_URL_ACADEMIC: 'https://docs.google.com/forms/d/e/1FAIpQLScYw2mHMG7TDbarj1IQbyYauh3OR60l-hAF9tKMYmz0FqXsOw/viewform?usp=dialog',
  FORM_URL_CAMPUS: 'https://docs.google.com/forms/d/e/1FAIpQLSdGA9SVNYOrQ4VijxOninPvyGwFqMOl5PO3DvM89y_dG5V5Yw/viewform?usp=dialog',
  FORM_URL_UNSPOKEN: 'https://forms.gle/FUWuKRswb79WWEi9A',
  FORM_URL_CONNECTIONS: 'https://docs.google.com/forms/d/e/1FAIpQLSfzbAbZhV_46gsXeidH08T3VxE5_s3AaHiOQ59x1AtHeGvnUg/viewform?usp=publish-editor',
  FORM_URL_RANDOM: 'https://docs.google.com/forms/d/e/1FAIpQLSc-QKrI8xtHJWKJUdR9ipVeu-2kWpVpArkvx3QpelWRAgFHcg/viewform?usp=publish-editor',
});

const FORUM_DIVISIONS = Object.freeze([
  {
    id: 'academic-survival',
    title: 'Academic Survival',
    description:
      'Academic pressure, career tensions, subject dilemmas, and focus struggles.',
    url: FORM_URLS.FORM_URL_ACADEMIC,
    icon: 'book-open',
    spanClass: 'md:col-span-3',
    isAnonymous: false,
  },
  {
    id: 'campus-diaries',
    title: 'Campus Diaries',
    description:
      'Everyday campus life, hostel adjustments, and college experiences.',
    url: FORM_URLS.FORM_URL_CAMPUS,
    icon: 'compass',
    spanClass: 'md:col-span-3',
    isAnonymous: false,
  },
  {
    id: 'the-unspoken',
    title: 'The Unspoken',
    description:
      'Your most sensitive thoughts, heavy feelings, and untold stories—shared completely anonymously.',
    url: FORM_URLS.FORM_URL_UNSPOKEN,
    icon: 'feather',
    spanClass: 'md:col-span-2',
    isAnonymous: true,
    badgeText: 'Anonymous',
  },
  {
    id: 'human-connections',
    title: 'Human Connections',
    description:
      'Friendships, relationships, loneliness, setting boundaries, and belonging.',
    url: FORM_URLS.FORM_URL_CONNECTIONS,
    icon: 'heart-handshake',
    spanClass: 'md:col-span-2',
    isAnonymous: false,
  },
  {
    id: 'random-corner',
    title: 'Random Corner',
    description:
      'Daily life venting, small wins, random thoughts, and everything in between.',
    url: FORM_URLS.FORM_URL_RANDOM,
    icon: 'coffee',
    spanClass: 'md:col-span-2',
    isAnonymous: false,
  },
]);

const CLUB_DOMAINS = Object.freeze([
  {
    title: 'Online Community & Peer Support',
    description:
      'Safe, moderated channels where students listen without judgment.',
    icon: 'heart-handshake',
  },
  {
    title: 'Event Management',
    description:
      'Warm, low-pressure campus gatherings that nurture genuine connection.',
    icon: 'calendar-heart',
  },
  {
    title: 'Games & Quizzes',
    description:
      'Lighthearted, mindful sessions designed to spark joy and ease stress.',
    icon: 'sparkles',
  },
  {
    title: 'Seminars & Outreach',
    description:
      'Open dialogues and awareness talks that normalize mental wellbeing.',
    icon: 'message-circle-heart',
  },
  {
    title: 'Social Media & Digital Outreach',
    description:
      'Gentle daily reminders, reflections, and helpful campus resources.',
    icon: 'sun',
  },
]);

const LEADERSHIP = Object.freeze({
  facultyCoordinator: {
    name: 'Prof. Dwaipayan Ghosh',
    role: 'Faculty Coordinator',
    affiliation: 'Kalyani Government Engineering College',
    photo: 'assets/images/dwaipayan_faculty.jpeg',
    photoPosition: 'object-top',
    email: 'dwaipghosh@gmail.com',
    linkedin: '',
  },
  studentConvenors: [
    {
      name: 'Saswati Majumder',
      departmentYear: 'MCA, 2nd Year',
      role: 'Convenor, Happyness Club KGEC',
      photo: 'saswati.jpeg',
      photoPosition: 'object-[50%_42%]',
      initials: 'SM',
      email: 'saswati.1911@gmail.com',
      linkedin: 'https://www.linkedin.com/in/saswati-majumder-361a75255/',
    },
    {
      name: 'Avisikta Kundu',
      departmentYear: 'ME, 2nd Year',
      role: 'Convenor, Happyness Club KGEC',
      photo: 'avisikta.jpeg',
      photoPosition: 'object-[50%_38%]',
      initials: 'AK',
      email: 'avisiktakundu2005@gmail.com',
      linkedin: 'https://www.linkedin.com/in/avisikta-kundu-995b5b401/',
    },
    {
      name: 'Swastik Sarkar',
      departmentYear: 'ECE, 3rd Year',
      role: 'Convenor, Happyness Club KGEC',
      photo: 'swastikS.jpeg',
      photoPosition: 'object-[50%_32%]',
      initials: 'SS',
      email: 'swastiksarkar2020@gmail.com',
      linkedin: 'https://www.linkedin.com/in/swastik-sarkar-710108327/',
    },
    {
      name: 'Sristy Singh',
      departmentYear: 'ECE, 3rd Year',
      role: 'Convenor, Happyness Club KGEC',
      photo: 'sristi.jpeg', 
      photoPosition: 'object-top',
      initials: 'SrS',
      email: 'sristinesingh25@gmail.com',
      linkedin: 'https://www.linkedin.com/in/sristy-singh-98511b327/',
    },
  ],
});

const SOCIAL_LINKS = Object.freeze([
  {
    label: 'Instagram',
    href: 'Instagram: https://www.instagram.com/happinessclubkgec?evlk=NTVlZ2JjeXgzbmU0',
    icon: 'instagram',
  },
  {
    label: 'Email',
    href: 'mailto:happinessclubkgec@gmail.com',
    icon: 'mail',
  },
  {
    label: 'KGEC Official',
    href: 'https://www.kgec.edu.in/',
    icon: 'globe',
  },
]);

window.HAPPYNESS_CONFIG = Object.freeze({
  FORM_URLS,
  FORUM_DIVISIONS,
  CLUB_DOMAINS,
  LEADERSHIP,
  SOCIAL_LINKS,
});
